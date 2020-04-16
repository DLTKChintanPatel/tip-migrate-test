package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.entities.enums.Settings;
import com.tiptech.cleandbtool.utils.SwingWorker;
import com.tiptech.cleandbtool.views.uielements.RingProgressIndicator;
import javafx.application.Platform;

import java.util.ArrayList;
import java.util.List;

import static org.apache.commons.lang3.StringUtils.isEmpty;


public class ProcessService{
    RingProgressIndicator ringProgressIndicator;
    MainWindowController mainWindowController;
    ItemMasterService itemMasterService;
    RiModuleService riModuleService;
    IpModuleService ipModuleService;
    NcModuleService ncModuleService;
    CaModuleService caModuleService;

    public ProcessService(RingProgressIndicator ringProgressIndicator, MainWindowController mainWindowController) {
        this.ringProgressIndicator = ringProgressIndicator;
        this.mainWindowController = mainWindowController;
        this.riModuleService = new RiModuleService();
        this.ipModuleService = new IpModuleService();
        this.itemMasterService = new ItemMasterService();
        this.ncModuleService = new NcModuleService();
        this.caModuleService = new CaModuleService();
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
            processPartNumberByModule(partNumber, businessUnit, "RI");
            processPartNumberByModule(partNumber, businessUnit, "IP");
            processPartNumberByModule(partNumber, businessUnit, "NC");
            processPartNumberByModule(partNumber, businessUnit, "CA");
            swingWorker.publish(i);
        }
    }

    private boolean processPartNumberByModule(String partNumber, String businessUnit, String moduleName) {
        mainWindowController.updateBeforeProcess(partNumber, businessUnit, moduleName);
        boolean success = false;
        switch (moduleName) {
            case "RI":
                Settings.currentProcessedModule = "RI";
                success = riModuleService.deleteFromRiTables(partNumber, businessUnit);
                break;
            case "IP":
                Settings.currentProcessedModule = "IP";
                success = ipModuleService.deleteFromIpTables(partNumber, businessUnit);
                break;
            case "NC":
                Settings.currentProcessedModule = "NC";
                success = ncModuleService.deleteFromNcTables(partNumber, businessUnit);
                break;
            case "CA":
                Settings.currentProcessedModule = "CA";
                success = caModuleService.deleteFromCaTables(partNumber, businessUnit);
                break;
            default:
                break;

        }
        boolean finalSuccess = success;
        mainWindowController.updateAfterProcess(finalSuccess, moduleName);
        return success;
    }
}
