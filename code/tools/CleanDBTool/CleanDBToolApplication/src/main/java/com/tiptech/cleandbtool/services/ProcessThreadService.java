// LINT_TAG BAC464127EB4EA38CF793B8EB7E6429E837A056731F5A54DAAE8000BDF66499E
package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.entities.enums.Settings;
import com.tiptech.cleandbtool.utils.SwingWorker;
import com.tiptech.cleandbtool.views.uielements.RingProgressIndicator;
import javafx.application.Platform;
import jdk.nashorn.internal.runtime.Context;

import java.util.ArrayList;
import java.util.List;

import java.util.ArrayList;
import java.util.List;

import static org.apache.commons.lang3.StringUtils.isEmpty;


public class ProcessThreadService extends Thread{
    RingProgressIndicator ringProgressIndicator;
    MainWindowController mainWindowController;
    PartNumberService partNumberService;
    RiModuleService riModuleService;

    public ProcessThreadService(RingProgressIndicator ringProgressIndicator, MainWindowController mainWindowController) {
        this.ringProgressIndicator = ringProgressIndicator;
        this.mainWindowController = mainWindowController;
        this.riModuleService = new RiModuleService(mainWindowController);
        this.partNumberService = new PartNumberService();
    }

    @Override
    public void run(){
        (new SwingWorker() {

            @Override
            protected Object doInBackground() throws Exception {
                processPartNumbers(this);
                String res = "Process Finished";
                return res;
            }
            @Override
            protected void process(List chunks) {
                int i = (int) chunks.get(chunks.size()-1);
                Platform.runLater(() -> ringProgressIndicator.setProgress(i));
            }

            @Override
            protected void done() {
                Platform.runLater(() -> mainWindowController.processFinished());
            }

        }).execute();
    }

    private void processPartNumbers(SwingWorker swingWorker) {
        List<String > partNumbers = new ArrayList<>();
        if(!isEmpty(Settings.directory)){
            partNumbers =  partNumberService.loadPartNumbers(Settings.directory);
        }
        for (int i = 0; i < partNumbers.size(); i++) {
            int finalI = i;
            List<String> finalPartNumbers = partNumbers;
            Platform.runLater(() -> mainWindowController.updateBeforeProcess(finalPartNumbers.get(finalI), "Ri"));
            boolean success = riModuleService.deleteFromRiTables(partNumbers.get(i), "PRD");
            try {
                Thread.sleep(10);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            boolean finalSuccess = success;
            Platform.runLater(() -> mainWindowController.updateAfterProcess(finalSuccess) );
            swingWorker.publish(i);
        }
    }
}
