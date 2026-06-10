@echo off
echo Copying Dela source files from original location to TIP project...
echo.

set SOURCE=C:\TipGit\TIP_Dela_Implement_Code\Dela_AI_UI\deltek-assistant-ui-master\src\lib
set DEST=c:\TipGit\TIP\code\client\src\sm_client\app\components\common\delaAssistant\lib

echo Source: %SOURCE%
echo Destination: %DEST%
echo.

REM Copy all remaining JavaScript files
echo Copying JavaScript files...
copy /Y "%SOURCE%\Assistant.js" "%DEST%\"
copy /Y "%SOURCE%\Avatar.js" "%DEST%\"
copy /Y "%SOURCE%\Conversation.js" "%DEST%\"
copy /Y "%SOURCE%\Disclaimer.js" "%DEST%\"
copy /Y "%SOURCE%\Message.js" "%DEST%\"
copy /Y "%SOURCE%\MessageFeedback.js" "%DEST%\"
copy /Y "%SOURCE%\Prompt.js" "%DEST%\"
copy /Y "%SOURCE%\temp.js" "%DEST%\"

echo.
echo Copying CSS files...
REM Copy all CSS files
copy /Y "%SOURCE%\Assistant.css" "%DEST%\"
copy /Y "%SOURCE%\Avatar.css" "%DEST%\"
copy /Y "%SOURCE%\Conversation.css" "%DEST%\"
copy /Y "%SOURCE%\Disclaimer.css" "%DEST%\"
copy /Y "%SOURCE%\Message.css" "%DEST%\"
copy /Y "%SOURCE%\MessageFeedback.css" "%DEST%\"
copy /Y "%SOURCE%\Prompt.css" "%DEST%\"

echo.
echo File copy complete!
echo.
pause
