// LINT_TAG B178995EAC14A178A3A1D69861E3903939CFF1C1831617AAD6BA27156C846B40
package com.tiptech.cleandbtool.utils;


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

    public static void appendLog(String text, Throwable exc, CommonTaskIF executingController) {
        text = "  "+ text+"\n";
        (new Thread() {
            public void run(String text) {
                if (exc != null) {
                    text += "\n" + ExceptionUtils.getStackTrace(exc);
                }
                executingController.updateDetailsLogScreen(text);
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
                    e.printStackTrace();
                }
            }
        }).run(text);
    }
}

