package com.tiptech.sqlviewutilty.services;

import com.tiptech.sqlviewutilty.controllers.MainWindowController;
import com.tiptech.sqlviewutilty.utils.FileCopyUtils;
import com.tiptech.sqlviewutilty.utils.Log;
import com.tiptech.sqlviewutilty.utils.SwingWorker;
import javafx.scene.control.ProgressBar;

import java.io.File;
import java.io.IOException;
import java.util.List;

public class FileCopyService {
    MainWindowController mainWindowController;
    File sourceLocation;
    File targetLocation;
    ProgressBar progressBar;
    Integer totalFiles;
    Integer processedFiles;
    FileCopyUtils fileCopyUtils;

    public FileCopyService(MainWindowController mainWindowController,
                           File sourceLocation, File targetLocation,
                           ProgressBar progressBar) throws IOException {
        this.sourceLocation = sourceLocation;
        this.targetLocation = targetLocation;
        this.mainWindowController = mainWindowController;
        this.progressBar = progressBar;
        this.totalFiles = 0;
        this.processedFiles = 0;
        this.fileCopyUtils = new FileCopyUtils();
    }

    public void startCopy() {
        (new SwingWorker() {
            @Override
            protected Object doInBackground() throws Exception {
                collectFiles(this);
                String res = "Copy Finished";
                return res;
            }

            @Override
            protected void process(List chunks) {
                processedFiles += chunks.size();
                Double progressValue = Double.valueOf(processedFiles) / Double.valueOf(totalFiles);
                progressBar.setProgress(progressValue);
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
            Log.appendLog("Error occurred while collecting files: " + e.getMessage());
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
                Log.appendLog("Error while copying file " + sourceFile.getName() + " : " + e.getMessage());
            }

            swingWorker.publish(i++);
        }
    }
}
