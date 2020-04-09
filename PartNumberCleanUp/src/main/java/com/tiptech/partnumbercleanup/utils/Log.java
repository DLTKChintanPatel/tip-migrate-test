package com.tiptech.partnumbercleanup.utils;

import java.awt.TextArea;

import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

import com.tiptech.partnumbercleanup.entities.enums.Settings;
import org.apache.commons.lang3.exception.ExceptionUtils;

public class Log {
    private static SimpleDateFormat dateFormatter = new SimpleDateFormat("dd-MM-yyyy");
    public static TextArea log;
    public static Throwable exc;

    public static void appendLineBreak() {
        Log.appendLog("=========================================================\n");
    }

    public static void appendLog(String text) {
        Log.appendLog(text, null);
    }

    public static void appendLog(String text, Throwable ex) {
        text = "  "+ text+"\n";
        log.append(text);
        exc = ex;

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
}

