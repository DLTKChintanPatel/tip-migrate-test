package com.tiptech.dbupdaterapplication;


import java.awt.TextArea;

import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

public class Log {
    private static SimpleDateFormat dateFormatter = new SimpleDateFormat("dd-MM-yyyy");
    public static TextArea log;

    public static void appendLog(String text) {
        text = "  "+ text+"\n";
        log.append(text);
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
            if(logFile.exists()) {
                bufferedWriter.append(text);
            }
            else {
                bufferedWriter.write(text);
            }
            bufferedWriter.close();
        } catch (IOException e) {
            System.out.println(e);
        }
    }
}
