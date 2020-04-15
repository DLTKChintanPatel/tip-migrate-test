// LINT_TAG BAC464127EB4EA38CF793B8EB7E6429E837A056731F5A54DAAE8000BDF66499E
package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.entities.enums.Settings;
import com.tiptech.cleandbtool.views.uielements.RingProgressIndicator;
import javafx.application.Platform;

import java.util.ArrayList;
import java.util.List;

import static org.apache.commons.lang3.StringUtils.isEmpty;


public class ProcessThreadService extends Thread{
    RingProgressIndicator ringProgressIndicator;
    int moduleProgress;
    MainWindowController mainWindowController;
    PartNumberService partNumberService;

    public ProcessThreadService(RingProgressIndicator ringProgressIndicator, MainWindowController mainWindowController) {
        this.ringProgressIndicator = ringProgressIndicator;
        this.mainWindowController = mainWindowController;
        this.moduleProgress = 0;
    }

    @Override
    public void run(){
        List<String > partNumbers = new ArrayList<>();
        if(!isEmpty(Settings.directory)){
            partNumbers =  partNumberService.loadPartNumbers(Settings.directory);
        }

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
