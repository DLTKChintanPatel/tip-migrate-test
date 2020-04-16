package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.repositories.CleanDbRepository;
import com.tiptech.cleandbtool.utils.Log;

public class IpModuleService {

    CleanDbRepository cleanDbRepository;

    public IpModuleService() {
        this.cleanDbRepository = new CleanDbRepository();
    }

    public boolean deleteFromIpTables(String partNumber, String businessUnit) {
        try {
            boolean success = true;
            success =  deleteFromIpResult(partNumber, businessUnit) && success;
            success =  deleteFromIpResultAudit(partNumber, businessUnit) && success;
            success =  deleteFromIpCustomData(partNumber, businessUnit) && success;
            success =  deleteFromIpSampHist(partNumber, businessUnit) && success;
            success =  deleteFromIpCurrAutoLevel(partNumber, businessUnit) && success;
            success =  deleteFromIpFirstReceipt(partNumber, businessUnit) && success;
            success =  deleteFromIpFirstReceiptAudit(partNumber, businessUnit) && success;
            success =  deleteFromIpMaster(partNumber, businessUnit) && success;
            success =  deleteFromIpNumResult(partNumber, businessUnit) && success;
            success =  deleteFromIpPopUp1(partNumber, businessUnit) && success;
            success =  deleteFromIpSkipLot(partNumber, businessUnit) && success;
            success =  deleteFromIpSkipLotAudit(partNumber, businessUnit) && success;
            success =  deleteFromIpTime(partNumber, businessUnit) && success;
            success =  deleteFromIpTransact(partNumber, businessUnit) && success;
            success =  deleteFromIpRecordToProc(partNumber, businessUnit) && success;
            success =  deleteFromIpTime(partNumber, businessUnit) && success;
            success =  deleteFromIpRecord(partNumber, businessUnit) && success;
            success =  deleteFromIpRecordAudit(partNumber, businessUnit) && success;
            success =  deleteFromGSkillLevelOverride(businessUnit) && success;
            success =  deleteFromIpNumCustDataCalcHist() && success;
            success =  deleteFromIpSampLevel() && success;
            success =  deleteFromIpSampLevelHist() && success;
            return success;
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog(e.getMessage());
            return false;
        }
    }

    private boolean deleteFromIpResult(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromIpResultAudit(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromIpCustomData(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromIpSampHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_samp_hist")) {
            return cleanDbRepository.deleteTableData("ip_samp_hist", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpCurrAutoLevel(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_curr_auto_level")) {
            return cleanDbRepository.deleteTableDataByPart("ip_curr_auto_level", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpFirstReceipt(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_first_receipt")) {
            return cleanDbRepository.deleteTableData("ip_first_receipt", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpFirstReceiptAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_first_receipt_audit")) {
            return cleanDbRepository.deleteTableData("ip_first_receipt_audit", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpNumResult(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_num_result")) {
            return cleanDbRepository.deleteTableData("ip_num_result", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpPopUp1(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_popup_1")) {
            return cleanDbRepository.deleteTableData("ip_popup_1", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpSkipLot(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_skip_lot")) {
            return cleanDbRepository.deleteTableDataByPart("ip_skip_lot", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpSkipLotAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_skip_lot_audit")) {
            return cleanDbRepository.deleteTableDataByPart("ip_skip_lot_audit", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpTime(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_time")) {
            return cleanDbRepository.deleteTableData("ip_time", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpTransact(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_transact")) {
            return cleanDbRepository.deleteTableData("ip_transact", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpRecordToProc(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ip_record_to_proc")) {
            return cleanDbRepository.deleteTableData("ip_record_to_proc", "IPSN", "IP_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpMaster(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("IP_MASTER")) {
            return cleanDbRepository.deleteTableDataByPart("IP_MASTER", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromIpRecordAudit(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromIpRecord(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromIpNumCustDataCalcHist() throws Exception {
        if (cleanDbRepository.tableExists("IP_NUM_CUST_DATA_CALC_HIST")) {
            return cleanDbRepository.deleteTableDataByPk("ip_num_result", "ip_num_result_pk", "IP_NUM_CUST_DATA_CALC_HIST", "ip_num_result_fk");
        } else {
            return false;
        }
    }

    private boolean deleteFromIpSampLevel() throws Exception {
        if (cleanDbRepository.tableExists("ip_samp_level")) {
            return cleanDbRepository.deleteTableDataByPk("ip_master", "ip_master_pk", "ip_samp_level", "ip_master_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromIpSampLevelHist() throws Exception {
        if (cleanDbRepository.tableExists("ip_samp_level_hist")) {
            return cleanDbRepository.deleteTableDataByPk("ip_master", "ip_master_pk", "ip_samp_level_hist", "ip_master_pk");
        } else {
            return false;
        }
    }
}
