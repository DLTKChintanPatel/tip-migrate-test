/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.dbupdaterapplication;


import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.HashMap;
import java.util.Map;

/**
 *
 * @author toha
 */
public class DBUpdater {
     public static void main(String[] args) {
         try {
             updateSetting(args);
             new ChooseDirectory();
        }catch(Exception ex) {
            ex.printStackTrace();
        } 
    }

    private static void updateSetting(String[] args) {

         Map<String,String> m = new HashMap<>();
        for (String a : args) {
            if (a.startsWith("--") && a.contains("=")) {
                System.out.println("Values " + a);  // Debugging purpose
                String[] kv = a.substring(2).split("=",2);
                if("directory".equals(kv[0])) {
                    Settings.directory = kv[1];
                }
                m.put(kv[0], kv[1]);
            }
        }
        try {
            // Get the user's Desktop path
            String desktopPath = System.getProperty("user.home") + File.separator + "Desktop";
            File logFile = new File(desktopPath, "dbupdater-log.txt");

            // Write the arguments to the log file
            try (PrintWriter writer = new PrintWriter(new FileWriter(logFile, true))) {
                writer.println("=== DBUpdater Started ===");
                for (int i = 0; i < args.length; i++) {
                    writer.println("Arg " + i + ": " + args[i]);
                }
                writer.println(); // Blank line between runs
            }

            System.out.println("Log written to: " + logFile.getAbsolutePath());

        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
