package com.tiptech.partnumbercleanup.services;

import com.jfoenix.controls.JFXTextField;
import com.tiptech.partnumbercleanup.uielements.RingProgressIndicator;
import javafx.application.Platform;


public class ProcessThreadService extends Thread{
    RingProgressIndicator ringProgressIndicator;
    int progress;
    JFXTextField currentAction;

    public ProcessThreadService(RingProgressIndicator ringProgressIndicator, JFXTextField currentAction) {
        this.ringProgressIndicator = ringProgressIndicator;
        this.currentAction = currentAction;
        this.progress = 0;

    }

    @Override
    public void run(){
        while(true) {
            try {
                Thread.sleep(100);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            Platform.runLater(() -> {
                ringProgressIndicator.setProgress(progress++);
                currentAction.setText("Deleting Part Number: Enosis_"+progress+" From Module: NC");
            });
            if(progress > 100) {
                Platform.runLater(() -> {
                    currentAction.setText("Process Finished!");
                });
                break;
            }
        }
    }
}
