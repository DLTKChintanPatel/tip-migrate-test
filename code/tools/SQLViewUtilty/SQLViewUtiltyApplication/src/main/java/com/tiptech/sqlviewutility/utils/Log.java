package com.tiptech.sqlviewutility.utils;

import com.tiptech.sqlviewutility.controllers.MainWindowController;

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

