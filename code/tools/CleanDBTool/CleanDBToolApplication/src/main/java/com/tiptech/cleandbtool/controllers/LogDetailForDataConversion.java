package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.interfaces.CommonTaskIF;
import com.tiptech.cleandbtool.utils.Log;

public class LogDetailForDataConversion extends Log {
    public static CommonTaskIF logForDataConversionController;
    public static void appendLineBreak() {
        appendLog("=========================================================\n");
    }

    public static void appendSqlLog(String text) {
        if (Settings.SHOW_SQL_LOG) {
            appendLog(text);
        }
    }

    public static void appendLog(String text) {
        Log.appendLog(text, null, logForDataConversionController);
    }

    public static void appendLog(String text, Throwable exc) {
        Log.appendLog(text, exc, logForDataConversionController);
    }
}
