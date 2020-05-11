package com.tiptech.sqlviewutilty.services;

import java.io.*;
import java.util.ArrayList;
import java.util.List;

public class CopyDirectoryService {
    public CopyDirectoryService() {
    }

    private List<List<File>> copy(File sourceLocation, File targetLocation) throws IOException {
        List<List<File>> fileList = new ArrayList<>();
        if (sourceLocation.isDirectory()) {
            fileList = copyDirectory(sourceLocation, targetLocation);
        } else {
            List<File> files = new ArrayList<>();
            files.add(sourceLocation);
            files.add(targetLocation);
            fileList.add(files);
        }
        return fileList;
    }

    public List<List<File>> copyDirectory(File source, File target) throws IOException {
        if (!target.exists()) {
            target.mkdir();
        }

        List<List<File>> fileList = new ArrayList<>();
        for (String f : source.list()) {
            fileList.addAll(copy(new File(source, f), new File(target, f)));
        }
        return fileList;
    }

    public void copyFile(File source, File target) throws IOException {
        try (
                InputStream in = new FileInputStream(source);
                OutputStream out = new FileOutputStream(target)
        ) {
            System.out.println("Started copying file: " + source.getName());
            byte[] buf = new byte[1024];
            int length;
            while ((length = in.read(buf)) > 0) {
                out.write(buf, 0, length);
            }
            System.out.println("Successfully copied file: " + source.getName());
        }
    }
}
