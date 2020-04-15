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
        try {
            return deleteFromRiResult(partNumber, businessUnit);
        } catch (Exception e) {
            e.printStackTrace();
            mainWindowController.updateLog(e.getMessage());
            return false;
        }
    }

    private boolean deleteFromRiResult(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_result")) {
            if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_result", "result_mtsn", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("ri_result", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromRiResultAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_result_audit")) {
            if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_result_audit", "result_mtsn", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("ri_result_audit", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSrcResult(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_src_result")) {
            if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_src_result", "result_mtsn", "SRCSN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("ri_src_result", "SRCSN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }
}
