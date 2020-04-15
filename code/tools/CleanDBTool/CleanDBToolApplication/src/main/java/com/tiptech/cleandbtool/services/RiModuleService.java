package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.repositories.CleanDbRepository;

public class RiModuleService {

    MainWindowController mainWindowController;
    CleanDbRepository cleanDbRepository;

    public RiModuleService(MainWindowController mainWindowController) {
        this.mainWindowController = mainWindowController;
        this.cleanDbRepository = new CleanDbRepository(mainWindowController);
    }

    public boolean deleteFromRiTables(String partNumber, String businessUnit) {
        return deleteFromRiResult(partNumber, businessUnit);
    }

    public boolean deleteFromRiResult(String partNumber, String businessUnit) {
        try {
            if (cleanDbRepository.tableExists("ri_result")) {
                if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_result", "result_mtsn", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ri_result", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } catch (Exception e) {
            e.printStackTrace();
            mainWindowController.updateLog(e.getMessage());
            return false;
        }
    }
}
