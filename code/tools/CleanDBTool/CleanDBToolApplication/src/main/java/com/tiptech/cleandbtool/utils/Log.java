// LINT_TAG 67266355127AA886B144517335E78C1BE452A86DBF25036A1F78DD6FE035F02
package com.tiptech.cleandbtool.utils;


import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.entities.enums.Settings;
import org.apache.commons.lang3.exception.ExceptionUtils;

public class Log {
    private static SimpleDateFormat dateFormatter = new SimpleDateFormat("dd-MM-yyyy");
    public static Throwable exc;
    public static MainWindowController mainWindowController;

    public static void appendLineBreak() {
        Log.appendLog("=========================================================\n");
    }

    public static void appendLog(String text) {
        Log.appendLog(text, null);
    }

    public static void appendLog(String text, Throwable ex) {
        text = "  "+ text+"\n";
        exc = ex;
        mainWindowController.updateDetailsLogScreen(text);
        (new Thread() {
            public void run(String text) {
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
        boolean sqlFlag = Boolean.parseBoolean(Settings.showSqlLog);
        if (sqlFlag) {
            Log.appendLog(text, null);
        }
    }
}

