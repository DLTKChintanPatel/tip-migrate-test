package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.repositories.CleanDbRepository;
import com.tiptech.cleandbtool.utils.Log;

public class IPModuleService {

    CleanDbRepository cleanDbRepository;

    public IPModuleService() {
        this.cleanDbRepository = new CleanDbRepository();
    }

    public boolean deleteFromIPTables(String partNumber, String businessUnit) {
        try {
            boolean success = true;
            success =  deleteFromIPResult(partNumber, businessUnit) && success;
            success =  deleteFromIPResultAudit(partNumber, businessUnit) && success;
            success =  deleteFromIPCustomData(partNumber, businessUnit) && success;
            success =  deleteFromIPSampHist(partNumber, businessUnit) && success;
            success =  deleteFromIPCurrAutoLevel(partNumber, businessUnit) && success;
            success =  deleteFromIPFirstReceipt(partNumber, businessUnit) && success;
            success =  deleteFromIPFirstReceiptAudit(partNumber, businessUnit) && success;
            success =  deleteFromIPMaster(partNumber, businessUnit) && success;
            success =  deleteFromIPNumResult(partNumber, businessUnit) && success;
            success =  deleteFromIPPopUp1(partNumber, businessUnit) && success;
            success =  deleteFromIPSkipLot(partNumber, businessUnit) && success;
            success =  deleteFromIPSkipLotAudit(partNumber, businessUnit) && success;
            success =  deleteFromIPTime(partNumber, businessUnit) && success;
            success =  deleteFromIPTransact(partNumber, businessUnit) && success;
            success =  deleteFromIPRecordToProc(partNumber, businessUnit) && success;
            success =  deleteFromIPTime(partNumber, businessUnit) && success;
            success =  deleteFromIPRecord(partNumber, businessUnit) && success;
            success =  deleteFromIPRecordAudit(partNumber, businessUnit) && success;
            success =  deleteFromGSkillLevelOverride(businessUnit) && success;
            success =  deleteFromIPNumCustDataCalcHist() && success;
            success =  deleteFromIPSampLevel() && success;
            success =  deleteFromIPSampLevelHist() && success;
            return success;
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog(e.getMessage());
            return false;
        }
    }

    private boolean deleteFromIPResult(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_result")) {
            if (cleanDbRepository.deleteMemoText("ip_memo_text", "ip_result", "result_mtsn", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("ip_result", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromIPResultAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_result_audit  ")) {
            if (cleanDbRepository.deleteMemoText("ip_memo_text", "ip_result_audit", "result_mtsn", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("ip_result_audit", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromGSkillLevelOverride(String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("g_skill_level_override")) {
            return cleanDbRepository.deleteFromGSkillOverride("IP_RESULT", "IP_RESULT_PK", "IP_RESULT", businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPCustomData(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_custom_data")) {
            if (cleanDbRepository.deleteMemoText("ip_memo_text", "ip_custom_data", "text_mtsn", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ip_crit_attach", "ip_grp_to_attach", "ip_custom_data", "attachment_grp", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ip_custom_data", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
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

    private boolean deleteFromIPSampHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_samp_hist")) {
            return cleanDbRepository.deleteTableData("ip_samp_hist", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPCurrAutoLevel(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_curr_auto_level")) {
            return cleanDbRepository.deleteTableDataByPart("ip_curr_auto_level", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPFirstReceipt(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_first_receipt")) {
            return cleanDbRepository.deleteTableData("ip_first_receipt", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPFirstReceiptAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_first_receipt_audit")) {
            return cleanDbRepository.deleteTableData("ip_first_receipt_audit", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPNumResult(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_num_result")) {
            return cleanDbRepository.deleteTableData("ip_num_result", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPPopUp1(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_popup_1")) {
            return cleanDbRepository.deleteTableData("ip_popup_1", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPSkipLot(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_skip_lot")) {
            return cleanDbRepository.deleteTableDataByPart("ip_skip_lot", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPSkipLotAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_skip_lot_audit")) {
            return cleanDbRepository.deleteTableDataByPart("ip_skip_lot_audit", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPTime(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_time")) {
            return cleanDbRepository.deleteTableData("ip_time", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPTransact(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_transact")) {
            return cleanDbRepository.deleteTableData("ip_transact", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPRecordToProc(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_record_to_proc")) {
            return cleanDbRepository.deleteTableData("ip_record_to_proc", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPMaster(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("IP_MASTER")) {
            return cleanDbRepository.deleteTableDataByPart("IP_MASTER", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIPRecordAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_record_audit")) {
            if (cleanDbRepository.deleteMemoText("ip_memo_text", "ip_record_audit", "audit_comments_mtsn", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ip_memo_text", "ip_record_audit", "lot_result_mtsn", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("ip_crit_attach", "ip_grp_to_attach", "ip_record_audit", "attachment_grp", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                        return cleanDbRepository.deleteTableData("ip_record_audit", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
                    } else {
                        return false;
                    }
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

    private boolean deleteFromIPRecord(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_record")) {
            if (cleanDbRepository.deleteMemoText("ip_memo_text", "ip_record", "audit_comments_mtsn", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ip_memo_text", "ip_record", "lot_result_mtsn", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("ip_crit_attach", "ip_grp_to_attach", "ip_record", "attachment_grp", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                        return cleanDbRepository.deleteTableDataByPart("ip_record", "PART_NUMBER", partNumber, businessUnit);
                    } else {
                        return false;
                    }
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

    private boolean deleteFromIPNumCustDataCalcHist() throws Exception {
        if (cleanDbRepository.tableExists("IP_NUM_CUST_DATA_CALC_HIST")) {
            return cleanDbRepository.deleteTableDataByPk("ip_num_result", "ip_num_result_pk", "IP_NUM_CUST_DATA_CALC_HIST", "ip_num_result_fk");
        } else {
            return false;
        }
    }

    private boolean deleteFromIPSampLevel() throws Exception {
        if (cleanDbRepository.tableExists("ip_samp_level")) {
            return cleanDbRepository.deleteTableDataByPk("ip_master", "ip_master_pk", "ip_samp_level", "ip_master_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromIPSampLevelHist() throws Exception {
        if (cleanDbRepository.tableExists("ip_samp_level_hist")) {
            return cleanDbRepository.deleteTableDataByPk("ip_master", "ip_master_pk", "ip_samp_level_hist", "ip_master_pk");
        } else {
            return false;
        }
    }
}
