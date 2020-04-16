package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.repositories.CleanDbRepository;
import com.tiptech.cleandbtool.utils.Log;

public class NcModuleService {

    CleanDbRepository cleanDbRepository;

    public NcModuleService() {
        this.cleanDbRepository = new CleanDbRepository();
    }

    public boolean deleteFromNcTables(String partNumber, String businessUnit) {
        try {
            boolean success = true;
            success =  deleteFromNcLine(partNumber, businessUnit) && success;
            success =  deleteFromNclienHist(partNumber, businessUnit) && success;
            return success;
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog(e.getMessage());
            return false;
        }
    }

    private boolean deleteFromNcLine(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ncline")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "ncline", "ncline_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ncline", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromNclienHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ncline_hist")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_hist", "ncline_hist", "ncline_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_hist", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ncline_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } else {
            return false;
        }
    }
}
