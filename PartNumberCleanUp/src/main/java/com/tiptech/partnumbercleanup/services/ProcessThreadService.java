package com.tiptech.partnumbercleanup.services;

import com.jfoenix.controls.JFXTextField;
import com.tiptech.partnumbercleanup.uielements.RingProgressIndicator;
import javafx.application.Platform;
import javafx.scene.control.ProgressBar;


public class ProcessThreadService extends Thread{
    RingProgressIndicator ringProgressIndicator;
    int moduleProgress;
    JFXTextField currentAction;

    public ProcessThreadService(RingProgressIndicator ringProgressIndicator, JFXTextField currentAction) {
        this.ringProgressIndicator = ringProgressIndicator;
        this.currentAction = currentAction;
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
                currentAction.setText("Processing Part Number: Enosis_"+moduleProgress+" For Module: RI ");
            });
            if(moduleProgress >= 70000) {
                Platform.runLater(() -> {
                    currentAction.setText("Process Finished!");
                });
                break;
            }
            moduleProgress++;
        }
    }
}
