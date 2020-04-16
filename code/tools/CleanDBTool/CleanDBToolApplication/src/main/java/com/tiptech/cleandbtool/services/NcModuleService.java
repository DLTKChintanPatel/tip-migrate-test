package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.repositories.CleanDbRepository;

public class NcModuleService {

    CleanDbRepository cleanDbRepository;

    public NcModuleService() {
        this.cleanDbRepository = new CleanDbRepository();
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


}
