package com.tiptech.sqlviewutilty.services;

import com.tiptech.sqlviewutilty.controllers.MainWindowController;
import com.tiptech.sqlviewutilty.utils.FileCopyUtils;
import com.tiptech.sqlviewutilty.utils.Log;
import com.tiptech.sqlviewutilty.utils.SwingWorker;
import javafx.application.Platform;

import java.io.File;
import java.io.IOException;
import java.util.List;

public class FileCopyService {
    MainWindowController mainWindowController;
    File sourceLocation;
    File targetLocation;


    public FileCopyService(MainWindowController mainWindowController,
                           File sourceLocation, File targetLocation) throws IOException {
        this.sourceLocation = sourceLocation;
        this.targetLocation = targetLocation;
        this.mainWindowController = mainWindowController;
    }

    public  void startCopy(){
        (new SwingWorker() {
            @Override
            protected Object doInBackground() throws Exception {
                copyFiles(this);
                String res = "Copy Finished";
                return res;
            }

            @Override
            protected void process(List chunks) {
                int i = (int) chunks.get(chunks.size() - 1);
                //Platform.runLater(() -> ringProgressIndicator.setProgress(i + 1));
            }

            @Override
            protected void done() {
                mainWindowController.processFinished();
            }
        }).execute();
    }

    private void copyFiles(SwingWorker swingWorker) {
        FileCopyUtils fileCopyUtils = new FileCopyUtils();
        try{
            List<List<File>> fileList = fileCopyUtils.copyDirectory(this.sourceLocation, this.targetLocation);
            Integer i = 0;
            for (List<File> files : fileList) {
                File sourceFile = files.get(0);
                File targetFile = files.get(1);

                try {
                    fileCopyUtils.copyFile(sourceFile, targetFile);
                } catch (Exception e) {
                    Log.appendLog("Error while copying file " + sourceFile.getName() + " : " + e.getMessage());
                }

                swingWorker.publish(i++);
            }
        }catch (Exception e){
            Log.appendLog("Error while copying file: " + e.getMessage());
        }

    }
}
