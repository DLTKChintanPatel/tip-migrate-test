If WinActivate("Open","") Then
	Sleep(2000)
ControlFocus("File Upload","","Edit1")
ControlSetText("File Upload","","Edit1",$CmdLine[1])
ControlClick ("File Upload","","Button1")
 Sleep(2000)
	;ControlClick("Open","","1]")$CmdLine[1]
   ;Send("{ENTER}")

EndIf;