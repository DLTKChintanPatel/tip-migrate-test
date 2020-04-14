// LINT_TAG 20713B055389F90793EB0E472F50644357BE22FA96E90CDD5856403B42D055A8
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
