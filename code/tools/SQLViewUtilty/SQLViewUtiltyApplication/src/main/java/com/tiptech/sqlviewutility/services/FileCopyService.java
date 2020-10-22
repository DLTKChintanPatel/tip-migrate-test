package com.tiptech.sqlviewutility.services;

import com.tiptech.sqlviewutility.controllers.MainWindowController;
import com.tiptech.sqlviewutility.utils.FileCopyUtils;
import com.tiptech.sqlviewutility.utils.Log;
import com.tiptech.sqlviewutility.utils.SwingWorker;
import javafx.scene.control.ProgressBar;
import javafx.scene.text.Text;

import java.io.File;
import java.io.IOException;
import java.util.List;

public class FileCopyService {
    MainWindowController mainWindowController;
    File sourceLocation;
    File targetLocation;
    ProgressBar progressBar;
    Text barPercent;
    Integer totalFiles;
    Integer processedFiles;
    FileCopyUtils fileCopyUtils;

    public FileCopyService(MainWindowController mainWindowController,
                           File sourceLocation, File targetLocation, ProgressBar progressBar, Text barPercent) throws IOException {
        this.sourceLocation = sourceLocation;
        this.targetLocation = targetLocation;
        this.mainWindowController = mainWindowController;
        this.progressBar = progressBar;
        this.barPercent = barPercent;
        this.totalFiles = 0;
        this.processedFiles = 0;
        this.fileCopyUtils = new FileCopyUtils();
    }

    public void startCopy() {
        (new SwingWorker() {
            @Override
            protected Object doInBackground() throws Exception {
                collectFiles(this);
                String res = "Export SQL Finished!";
                return res;
            }

            @Override
            protected void process(List chunks) {
                processedFiles += chunks.size();
                Double progressValue = Double.valueOf(processedFiles) / Double.valueOf(totalFiles);
                Integer percentage = (int) (Math.round(progressValue * 100.0));
                progressBar.setProgress(progressValue);
                barPercent.setText(String.valueOf(percentage) + "%");
            }

            @Override
            protected void done() {
                mainWindowController.processFinished();
            }
        }).execute();
    }

    private void collectFiles(SwingWorker swingWorker) {
        try {
            List<List<File>> fileList = this.fileCopyUtils.copyDirectory(this.sourceLocation, this.targetLocation);
            this.totalFiles = fileList.size();
            copyFiles(swingWorker, fileList);
        } catch (Exception e) {
            Log.appendLog("Failed collecting files: " + e.getMessage());
        }
    }

    private void copyFiles(SwingWorker swingWorker, List<List<File>> fileList) {
        Integer i = 0;
        for (List<File> files : fileList) {
            File sourceFile = files.get(0);
            File targetFile = files.get(1);

            try {
                this.fileCopyUtils.copyFile(sourceFile, targetFile);
            } catch (Exception e) {
                Log.appendLog("Failed copying file: " + sourceFile.getAbsolutePath() + " : " + e.getMessage());
            }

            swingWorker.publish(i++);
        }
    }
}
