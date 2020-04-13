// LINT_TAG C077D57A9A040534D3AC0E69DA50E5016D4549736DAFB7B66DA3FAB4E52F555D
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
            String partNumber = "sample_pn_" + moduleProgress/4;
            String []modules = {"RI", "NC", "CA", "CH"};
            String module = modules[moduleProgress%4];
            Platform.runLater(() -> {
                ringProgressIndicator.setProgress(moduleProgress);
                mainWindowController.updateBeforeProcess(partNumber, module);
            });
            try {
                Thread.sleep(100);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            Platform.runLater(() -> mainWindowController.updateAfterProcess(true, null));
            if(moduleProgress >= ringProgressIndicator.getTotal()) {
                Platform.runLater(() -> mainWindowController.processFinished());
                break;
            }
            moduleProgress++;
        }
    }
}
