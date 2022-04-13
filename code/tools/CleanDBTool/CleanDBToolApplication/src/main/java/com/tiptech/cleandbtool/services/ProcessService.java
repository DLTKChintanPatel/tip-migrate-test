package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.entities.enums.Enums.MODULE;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.interfaces.CommonTaskIF;
import com.tiptech.cleandbtool.utils.SwingWorker;
import com.tiptech.cleandbtool.utils.Utils;
import com.tiptech.cleandbtool.views.uielements.RingProgressIndicator;
import javafx.application.Platform;

import java.util.ArrayList;
import java.util.List;

import static org.apache.commons.lang3.StringUtils.isEmpty;


public class ProcessService{
    RingProgressIndicator ringProgressIndicator;
//    MainWindowController mainWindowController;
    CommonTaskIF mainWindowController;
    ItemMasterService itemMasterService;
    RIModuleService riModuleService;
    IPModuleService ipModuleService;
    NCModuleService ncModuleService;
    CAModuleService caModuleService;

    public ProcessService(RingProgressIndicator ringProgressIndicator, CommonTaskIF mainWindowController) {
        this.ringProgressIndicator = ringProgressIndicator;
        this.mainWindowController = mainWindowController;
        this.riModuleService = new RIModuleService();
        this.ipModuleService = new IPModuleService();
        this.itemMasterService = new ItemMasterService();
        this.ncModuleService = new NCModuleService();
        this.caModuleService = new CAModuleService();
    }

    public void startProcess(){
        (new SwingWorker() {
            @Override
            protected Object doInBackground() throws Exception {
                processPartNumbers(this);
                String res = "Process Finished";
                return res;
            }

            @Override
            protected void process(List chunks) {
                int i = (int) chunks.get(chunks.size() - 1);
                Platform.runLater(() -> ringProgressIndicator.setProgress(i + 1));
            }

            @Override
            protected void done() {
                mainWindowController.processFinished();
            }
        }).execute();
    }

    private void processPartNumbers(SwingWorker swingWorker) {
        List<ItemMaster> itemMasters = new ArrayList<>();

        if(!isEmpty(Settings.directory)){
            itemMasters =  itemMasterService.loadPartNumbers(Settings.directory);
        }

        for (int i = 0; i < itemMasters.size(); i++) {
            String partNumber = itemMasters.get(i).getPartNumber();
            String businessUnit = itemMasters.get(i).getBusinessUnit();
            processPartNumberByModule(partNumber, businessUnit, MODULE.RI);
            processPartNumberByModule(partNumber, businessUnit, MODULE.IP);
            processPartNumberByModule(partNumber, businessUnit, MODULE.NC);
            processPartNumberByModule(partNumber, businessUnit, MODULE.CA);
            swingWorker.publish(i);
        }
    }

    private boolean processPartNumberByModule(String partNumber, String businessUnit, MODULE moduleName) {
        long startTime = System.currentTimeMillis();
        mainWindowController.updateBeforeProcess(partNumber, businessUnit, moduleName.getValue());
        Settings.currentProcessedModule = moduleName.getValue();
        boolean success = false;

        switch (moduleName) {
            case RI:
                success = riModuleService.deleteFromRITables(partNumber, businessUnit);
                break;
            case IP:
                success = ipModuleService.deleteFromIPTables(partNumber, businessUnit);
                break;
            case NC:
                success = ncModuleService.deleteFromNCTables(partNumber, businessUnit);
                break;
            case CA:
                success = caModuleService.deleteFromCATables(partNumber, businessUnit);
                break;
            default:
                break;
        }

        boolean finalSuccess = success;
        long endTime = System.currentTimeMillis();
        String elapsedTime = Utils.convertElapsedTimeToString(startTime, endTime);
        mainWindowController.updateAfterProcess(finalSuccess, moduleName.getValue(), elapsedTime);
        return success;
    }
}
