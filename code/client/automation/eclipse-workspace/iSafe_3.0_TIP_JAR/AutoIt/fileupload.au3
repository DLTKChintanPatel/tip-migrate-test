Sleep(2000)
If WinActivate("Open","") Then
	Sleep(2000)
	ControlSend("Open","","[Class:Edit;Instance:1]","C:\Users\Autotest_dev1\eclipse-workspace\iSafe_3.0_TIP_JAR\ToUpload\Automation Test.txt")
	ControlClick("Open","","[Class:Button;Instance:1]")
   Sleep(2000)
	;ControlClick("Open","","1]")$CmdLine[1]
   ;Send("{ENTER}")
Else
	MsgBox ("","","s")
EndIf;