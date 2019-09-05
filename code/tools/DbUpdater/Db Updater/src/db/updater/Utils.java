package db.updater;

import javax.swing.JFileChooser;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.nio.file.Files;
import java.nio.file.Paths;

public class Utils {
    public static void saveDirectory(String directory) {
        try {
            BufferedWriter bufferedWriter = new BufferedWriter(new FileWriter(new File("directory.txt")));
            Settings.directory = directory;
            bufferedWriter.write(directory);
            bufferedWriter.close();
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }

    public static String getDirectory() {
        try {
            return new String(Files.readAllBytes(Paths.get("directory.txt")));
        } catch (Exception e) {
            System.out.println(e.getMessage());
            return "";
        }
    }

    public static String selectDirectory() {
        JFileChooser fileChooser = new JFileChooser();
        fileChooser.setFileSelectionMode(JFileChooser.DIRECTORIES_ONLY);
        fileChooser.setAcceptAllFileFilterUsed(false);
        if (fileChooser.showOpenDialog(null) == JFileChooser.APPROVE_OPTION) {
            return  fileChooser.getSelectedFile().toString();
        } else {
            return "";
        }
    }

    public static int compareVersion(String x, String y) {
        String a[] = x.split("\\.");
        String b[] = y.split("\\.");
        int minLength = Math.min(a.length, b.length);
        for(int i = 0; i<minLength; i++) {
            int aa = Integer.parseInt(a[i]);
            int bb = Integer.parseInt(b[i]);
            if( aa < bb) {
                return -1;
            } else if(aa > bb) {
                return  1;
            }
        }
        if(a.length < b.length) return -1;
        else if(a.length > b.length ) return 1;
        return  0;
    }
}
