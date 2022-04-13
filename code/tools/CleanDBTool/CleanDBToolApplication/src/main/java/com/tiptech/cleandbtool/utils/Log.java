package com.tiptech.cleandbtool.utils;


import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.interfaces.CommonTaskIF;
import org.apache.commons.lang3.exception.ExceptionUtils;

import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

public class Log {
    private static SimpleDateFormat dateFormatter = new SimpleDateFormat("dd-MM-yyyy");
    public static Throwable exc;
//    public static MainWindowController mainWindowController;
    public static CommonTaskIF mainWindowController;

    public static void appendLineBreak() {
        Log.appendLog("=========================================================\n");
    }

    public static void appendLog(String text) {
        Log.appendLog(text, null);
    }

    public static void appendLog(String text, Throwable ex) {
        text = "  "+ text+"\n";
        exc = ex;
        (new Thread() {
            public void run(String text) {
                mainWindowController.updateDetailsLogScreen(text);
                String currentDate = dateFormatter.format(new Date());
                String logFolderPath = Utils.getAppdataDirectory() +"\\Logs";
                if(Settings.os.toLowerCase().contains("linux")) {
                    logFolderPath = logFolderPath.replaceAll("\\\\","/");
                }
                File logFolder = new File(logFolderPath);
                if(!logFolder.exists()) {
                    logFolder.mkdir();
                }
                String logFilePath = logFolderPath+"\\"+ currentDate+".txt";
                if(Settings.os.toLowerCase().contains("linux")) {
                    logFilePath = logFilePath.replaceAll("\\\\","/");
                }
                File logFile = new File(logFilePath);
                try {
                    BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(logFile, logFile.exists()));
                    if (exc != null) {
                        text += "\n" + ExceptionUtils.getStackTrace(exc);
                    }
                    if(logFile.exists()) {
                        bufferedWriter.append(text);
                    }
                    else {
                        bufferedWriter.write(text);
                    }
                    bufferedWriter.close();
                } catch (IOException e) {
                    e.printStackTrace();
                }
            }
        }).run(text);
    }

    public static void appendSqlLog(String text) {
        if (Settings.SHOW_SQL_LOG) {
            Log.appendLog(text, null);
        }
    }
}

