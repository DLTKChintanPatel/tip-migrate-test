package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.views.uielements.RingProgressIndicator;
import javafx.application.Platform;


public class ProcessThreadService extends Thread{
    RingProgressIndicator ringProgressIndicator;
    int moduleProgress;
    MainWindowController mainWindowController;

    public ProcessThreadService(RingProgressIndicator ringProgressIndicator, MainWindowController mainWindowController) {
        this.ringProgressIndicator = ringProgressIndicator;
        this.mainWindowController = mainWindowController;
        this.moduleProgress = 0;
    }

    @Override
    public void run(){
        while(true) {
            try {
                Thread.sleep(1);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            Platform.runLater(() -> {
                ringProgressIndicator.setProgress(moduleProgress);
                String partNumber = "sample_pn_" + moduleProgress/4;
                String []modules = {"RI", "NC", "CA", "CH"};
                String module = modules[moduleProgress%4];
                mainWindowController.updateCurrentActionText(partNumber, module);
            });
            if(moduleProgress >= ringProgressIndicator.getTotal()) {
                Platform.runLater(() -> mainWindowController.processFinished());
                break;
            }
            moduleProgress++;
        }
    }
}
