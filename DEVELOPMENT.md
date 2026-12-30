# PatientTriage 開発場所

2026-09-05に分散した実装を統合。このPCでは C:\dev\patient-triage と C:\dev\patient-triage-android が正本です。

## 統合したもの
- Web: C:\dev 側のキャラ・会話・表示修正と未コミットのPixel Watch連携。
- Web / Android: 2026-09-05の外部AI通知撤去。GASデータ同期と端末通知は維持。
- Android: .codex-tmp に残っていたWatchブリッジ・WearSyncプラグイン・wearモジュール。
- キャッシュ用のWeb資産ハッシュ更新とWatchスクリプトの読み込みを両方維持。
- 旧版にしかない設計資料も保存。旧フォルダは参照用で、開発元ではありません。

## 別のWindows PCで再開（2026-12-30）

Web は master、Android は main。GitHub で両方を読めるアカウントを使う。Git、Node.js 22以上（確認環境は24）、Android Studio と SDK Platform 36、Build-Tools 36.0.0、Platform-Tools を用意する。Webだけの編集にはAndroid Studioは不要。

### 初回取得

空の作業場所で PowerShell を使う。既存のコピーがある場合は各フォルダで git status -sb と git remote -v を確認し、未保存変更を保護してから git pull --ff-only で更新する。競合時は上書きしない。

~~~powershell
New-Item -ItemType Directory -Force C:\dev | Out-Null
Set-Location C:\dev
git clone -b master https://github.com/lycoris6-png/patient-triage.git
git clone -b main https://github.com/lycoris6-png/patient-triage-android.git
~~~

Codex で2つの正本を開き、両方の AGENTS.md と DEVELOPMENT.md を読む。Web変更は index.html と prototype_unified_triage.app.js が中心。Androidの www や assets/public は同期で再作成される。古い PATIENT_TRIAGE_WEB_ROOT を使わない。

### 検証とビルド

~~~powershell
Set-Location C:\dev\patient-triage
node --check prototype_unified_triage.app.js
Set-Location C:\dev\patient-triage-android
Remove-Item Env:PATIENT_TRIAGE_WEB_ROOT -ErrorAction SilentlyContinue
npm.cmd ci
npm.cmd run check
npm.cmd run cap:sync
$env:JAVA_HOME = 'C:\Program Files\Android\Android Studio\jbr'
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
Set-Location android
.\gradlew.bat :app:assembleDebug
~~~

各ステップの成功を確認して進む。Web側を変更したら cap:sync 以降をやり直す。時計の通常利用は :wear:assembleRelease。端末への上書きは下の署名確認後に行う。

### 手元の Pixel と Watch への更新

署名鍵はGit管理外。7-Zipで本人が Peitori-signing.7z を展開する。パスワードはチャットやコマンドに貼らず7-Zipの入力画面を使う。既存の鍵を上書きせず、展開先を %LOCALAPPDATA%\PeitoriSigning\debug.keystore とする。PowerShell で上の JAVA_HOME と ANDROID_HOME を設定した状態で以下を実行する。

~~~powershell
Set-Location C:\dev\patient-triage-android\android
$env:ANDROID_USER_HOME = "$env:LOCALAPPDATA\PeitoriSigning"
if (!(Test-Path "$env:ANDROID_USER_HOME\debug.keystore")) { throw '署名鍵が見つかりません' }
.\gradlew.bat --no-daemon :app:assembleDebug
if ($LASTEXITCODE) { throw 'ビルド失敗' }
$apk = 'app\build\outputs\apk\debug\app-debug.apk'
$cert = & "$env:ANDROID_HOME\build-tools\36.0.0\apksigner.bat" verify --print-certs $apk
if ($LASTEXITCODE -or !($cert -match 'certificate SHA-256 digest: 59ce73416f546739046506f21864d63533bf71a00365ece857f8c3377db76a5f')) { throw '署名不一致。インストールを中止' }
& "$env:ANDROID_HOME\platform-tools\adb.exe" devices -l
~~~

端末とバックアップを確認し、対象のシリアルを指定して adb -s SERIAL install -r で更新。署名が違う場合や鍵がない場合もアンインストールやデータ消去をしない。時計にも同じ鍵を使う。共有PCでは専用のWindowsユーザーを使い、持ち出した鍵やログイン状態を残さない。

### 今回の引き継ぎ

- 回診・カルテなしの日、朝夜の回想、7組14人、今朝の手動作画、入力後の朝表示再試行を実装。朝の未表示は実機で原因を断定できていない。次の朝6時以降に再確認する。
- Web の docs/PeitoriStills.md と docs/PeitoriStills.gs を参照。既存の作画用GASは資料対応のバージョン3。PC変更だけなら再デプロイも再設定も不要。鍵・トークン・患者データ・私的な設定資料はGitに入れない。自動表示と有料生成は端末別。回想から保存状態を確認できる。テストは架空データを使い、実課金を伴う生成は本人の指示時だけにする。
- 帰る前に両方の git status -sb を確認し、本人の指示でコミットとpush。元のPCでは両方とも git pull --ff-only で受け取る。

## 巻き戻り防止
- 同時に両PCで同じファイルを編集しない。出発側の変更を保存してから引き渡す。
- 引き継ぎはWeb・Androidの2フォルダを一組で行う。Git未コミット変更も含める。
- www/ やAPKからソースを戻さない。日時だけを根拠に別コピーで上書きしない。
- マーカー .patient-triage-workspace.json は両方で対にする。
- 統合時の履歴は参考情報。最新状態は Git で確認する。

## Pixel Watch（2026-09-12 実機で同期・完了操作まで確認済み）

ソースの場所:
- 時計アプリ: patient-triage-android/android/wear（Kotlin + Compose for Wear。画面は wear/.../ui/PatientTriageWearApp.kt、同期は .../sync、計測は .../run、Tileは .../tile）
- 電話側の橋渡し: patient-triage-android/android/app/.../WearSyncPlugin.kt と native/watch-bridge.js
- Web側の送信データ生成: patient-triage/prototype_unified_triage.app.js の buildWatchStatePayload 付近（patient-triage-watch-state / patient-triage-watch-command イベント）

絶対に守ること:
- 時計アプリの applicationId は電話と同じ io.github.lycoris6png.patienttriage にする（wear/build.gradle）。Wear OSのData Layerは同じIDと同じ署名でないと同期しない。Kotlinのnamespaceだけ .wear。
- 時計は release（wear/build.gradle で minify・-dontobfuscate・debug鍵署名）を入れる。debug版はComposeが目に見えて重い。
- ビルドは必ず C:\dev で行う。OneDrive配下だとGradleが assets を読めず失敗する。

更新手順（「時計を更新して」と頼まれたらこれ）:
1. `set JAVA_HOME=C:\Program Files\Android\Android Studio\jbr`、`set ANDROID_HOME=C:\Users\Lycor\AppData\Local\Android\Sdk`（local.properties は無い）
2. Web側を変えたときは patient-triage-android で `npm run cap:sync` → `android\gradlew.bat :app:assembleDebug` → 電話へ `adb install -r android\app\build\outputs\apk\debug\app-debug.apk`
3. 時計は `android\gradlew.bat :wear:assembleRelease` → `adb -s <時計> install -r android\wear\build\outputs\apk\release\wear-release.apk`
4. 時計の起動確認: `adb -s <時計> shell am start -n io.github.lycoris6png.patienttriage/io.github.lycoris6png.patienttriage.wear.MainActivity`

時計へのadb接続（無線、USB端子なし）:
- 時計の 設定 → 開発者向けオプション → ワイヤレスデバッグ → 「新しいデバイスとペア設定」の IP:ポート と6桁コードで `adb pair IP:ポート コード`
- 接続用ポートはペア用と別。`adb mdns services` の `_adb-tls-connect._tcp` 行に出る IP:ポート で `adb connect`。以後 `-s IP:ポート` で指定
- adb は C:\Users\Lycor\AppData\Local\Android\Sdk\platform-tools\adb.exe（PATH未登録）。PowerShellで引用符付きパスを呼ぶときは先頭に `&`

仕様メモ:
- 時計は表示・操作端末で、正本はWeb（PWA）。時計からは「完了」「回診チェック切替」を operationId 付きコマンドで送り、PWAが適用してからackする。時計単独で全データは書き換えない。
- タイマー・件数カウンターは時計内で完結（PWAの計測状態とは同期しない）。完了だけコマンドで飛ぶ。
- Tileには残件数と進捗だけ出し、患者名・タスク名は出さない。

## 一件ずつ進めるモードの入口（2026-10 「いまここ」に一本化）

- ドックの入口は「🔦 いまここ」だけ。一覧はそのまま、次の一手の患者を照らして他を薄くする（spotlightMode / SpotlightBar）。
- 「⚡ 次の一手」「🔋 低燃費」はドックから外しただけで、コードは残している（suggestNext・SuggestionCard・focusMode・toggleLowEnergyMode）。戻すときはドックの action-cluster-primary にボタンを足せばよい。低燃費が保存済みで起動したときは、いまここ として復帰する。
- 簡易モード（患者を1人ずつ別画面）はヘッダーから外し、画面下の「プリセット編集」の上に「🔋 簡易モードを開く」として置いた（togglePatientEnergyMode）。
- 「詰まりから1つ」も いまここ で照らす（一歩完了ボタンあり）。
- 次の一手の選び方は suggestNext 冒頭のコメント参照（時刻超過を先に／直前の患者を続ける／「あとで」で60分出にくく／すきまは0.35倍で混ぜる）。

## 未完了
- E2B TPU版4.0 GBの端末内AIは未実装。Pixel 10 Pro Fold / Edge Galleryで日本語生成OKとの報告あり。
- GAS側で稼働中の定期通知トリガーは未停止。
- Watch: 時計での「詰まり」マーク、予定通知からの起動、Bluetooth切断中の長時間運用テストは未実施。
- APKの更新インストールには前のAPKと同じ署名が必要。時計もデバッグ鍵（~/.android/debug.keystore）で署名しているので、PCを替えるときはこの鍵を持っていく。引き継ぎZIPには秘密鍵を含めていません。
