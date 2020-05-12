package com.tiptech.sqlviewutilty.utils;

import com.tiptech.sqlviewutilty.controllers.MainWindowController;

public class Log {
    public static MainWindowController mainWindowController;

    public static void appendLineBreak() {
        Log.appendLog("=========================================================\n");
    }

    public static void appendLog(String text) {
        text = "  " + text + "\n";
        mainWindowController.updateDetailsLogScreen(text);
    }
}

