package db.updater;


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
        text+="\n";
        log.append(text);
        String currentDate = dateFormatter.format(new Date());
        String filePath = Settings.directory + "\\database_scripts\\"+currentDate+" logs.txt";
        File file = new File(filePath);

        try {
            BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(file, file.exists()));
            if(file.exists())
                bufferedWriter.append(text);
            else
                bufferedWriter.write(text);
            bufferedWriter.close();
        } catch (IOException e) {
            System.out.println("file not found");
        }
    }
}
