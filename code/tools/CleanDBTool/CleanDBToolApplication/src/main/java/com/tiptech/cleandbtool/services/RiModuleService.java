package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.repositories.CleanDbRepository;
import com.tiptech.cleandbtool.utils.Log;

public class RiModuleService {

    CleanDbRepository cleanDbRepository;

    public RiModuleService() {
        this.cleanDbRepository = new CleanDbRepository();
    }

    public boolean deleteFromRiTables(String partNumber, String businessUnit) {
        try {
            boolean success = true;
            success =  deleteFromRiResult(partNumber, businessUnit) && success;
            success =  deleteFromRiResultAudit(partNumber, businessUnit) && success;
            success =  deleteFromRiSrcResult(partNumber, businessUnit) && success;
            success =  deleteFromRiSrcResultAudit(partNumber, businessUnit) && success;
            success =  deleteFromRiCustomData(partNumber, businessUnit) && success;
            success =  deleteFromRiSampHist(partNumber, businessUnit) && success;
            success =  deleteFromRiFirstRcptHist(partNumber, businessUnit) && success;
            success =  deleteFromRiDateCode(partNumber, businessUnit) && success;
            success =  deleteFromRiMaster(partNumber, businessUnit) && success;
            success =  deleteFromRiFirstArticle(partNumber, businessUnit) && success;
            success =  deleteFromRiFirstArticleAudit(partNumber, businessUnit) && success;
            success =  deleteFromRiNumResult(partNumber, businessUnit) && success;
            success =  deleteFromRiSerial(partNumber, businessUnit) && success;
            success =  deleteFromRiSerialByReceiverNumber(partNumber, businessUnit) && success;
            success =  deleteFromRiTime(partNumber, businessUnit) && success;
            success =  deleteFromRiTransact(partNumber, businessUnit) && success;
            success =  deleteFromRiTransactHist(partNumber, businessUnit) && success;
            success =  deleteFromRiReceiver(partNumber, businessUnit) && success;
            success =  deleteFromRiReceiverClause(partNumber, businessUnit) && success;
            success =  deleteFromRiPoDistribution(partNumber, businessUnit) && success;
            success =  deleteFromRiRecord(partNumber, businessUnit) && success;
            success =  deleteFromRiRecordAudit(partNumber, businessUnit) && success;
            success =  deleteFromRiPriority(partNumber, businessUnit) && success;
            success =  deleteFromRiNumCustDataCalcHist() && success;
            success =  deleteFromRiSampLevel() && success;
            success =  deleteFromRiSampLevelHist() && success;
            success =  deleteFromRiSubTierAssociation() && success;
            success =  deleteFromRiSubTierAssoAudit() && success;
            success =  deleteFromRiSnMeas(businessUnit) && success;
            success =  deleteFromGSkillLevelOverride(businessUnit) && success;
            return success;
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog(e.getMessage());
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

    private boolean deleteFromRiSrcResultAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_src_result_audit")) {
            if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_src_result_audit", "result_mtsn", "SRCSN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("ri_src_result_audit", "SRCSN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromRiCustomData(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_custom_data")) {
            if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_custom_data", "text_mtsn", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ri_crit_attach", "ri_grp_to_attach", "ri_custom_data", "attachment_grp", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ri_custom_data", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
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

    private boolean deleteFromRiSampHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_samp_hist")) {
            return cleanDbRepository.deleteTableDataByPart("ri_samp_hist", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiFirstRcptHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("RI_FIRST_RCPT_HIST")) {
            return cleanDbRepository.deleteTableDataByPart("RI_FIRST_RCPT_HIST", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSkipLotHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("RI_SKIP_LOT_HIST")) {
            return cleanDbRepository.deleteTableDataByPart("RI_SKIP_LOT_HIST", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiDateCode(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_date_code")) {
            return cleanDbRepository.deleteTableData("ri_date_code", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        }else {
            return false;
        }
    }

    private boolean deleteFromRiMaster(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_master")) {
            return cleanDbRepository.deleteTableDataByPart("ri_master", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiFirstArticle(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_first_article")) {
            return cleanDbRepository.deleteTableData("ri_first_article", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiFirstArticleAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_first_article_audit")) {
            return cleanDbRepository.deleteTableData("ri_first_article_audit", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiNumResult(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_num_result")) {
            return cleanDbRepository.deleteTableData("ri_num_result", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiPriority(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_priority")) {
            return cleanDbRepository.deleteTableDataByPart("ri_priority", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSerial(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_serial")) {
            return cleanDbRepository.deleteTableDataByPart("ri_serial", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSerialByReceiverNumber(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_serial")) {
            return cleanDbRepository.deleteTableData("ri_serial", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiTime(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_time")) {
            return cleanDbRepository.deleteTableData("ri_time", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiTransact(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_transact")) {
            return cleanDbRepository.deleteTableData("ri_transact", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiTransactHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_transact_hist")) {
            return cleanDbRepository.deleteTableData("ri_transact_hist", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        }else {
            return false;
        }
    }

    private boolean deleteFromRiReceiver(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("sr_receiver")) {
            return cleanDbRepository.deleteTableData("sr_receiver", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiReceiverClause(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_receiver_clause")) {
            return cleanDbRepository.deleteTableData("ri_receiver_clause", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }



    private boolean deleteFromRiPoDistribution(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_po_distributions")) {
            return cleanDbRepository.deleteTableData("ri_po_distributions", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRiRecordAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_record_audit")) {
            if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_record_audit", "audit_comments_mtsn", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_record_audit", "lot_result_mtsn", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("ri_crit_attach", "ri_grp_to_attach", "ri_record_audit", "attachment_grp", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                        return cleanDbRepository.deleteTableData("ri_record_audit", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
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

    private boolean deleteFromRiRecord(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_record")) {
            if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_record", "audit_comments_mtsn", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ri_memo_text", "ri_record", "lot_result_mtsn", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("ri_crit_attach", "ri_grp_to_attach", "ri_record", "attachment_grp", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit)) {
                        return cleanDbRepository.deleteTableDataByPart("ri_record", "PART_NUMBER", partNumber, businessUnit);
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

    private boolean deleteFromRiNumCustDataCalcHist() throws Exception {
        if (cleanDbRepository.tableExists("RI_NUM_CUST_DATA_CALC_HIST")) {
            return cleanDbRepository.deleteTableDataByPk("ri_num_result", "ri_num_result_fk", "RI_NUM_CUST_DATA_CALC_HIST", "ri_num_result_fk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSampLevel() throws Exception {
        if (cleanDbRepository.tableExists("ri_samp_level")) {
            return cleanDbRepository.deleteTableDataByPk("ri_master", "ri_master_pk", "ri_samp_level", "ri_master_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSampLevelHist() throws Exception {
        if (cleanDbRepository.tableExists("ri_samp_level_hist")) {
            return cleanDbRepository.deleteTableDataByPk("ri_master", "ri_master_pk", "ri_samp_level_hist", "ri_master_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSubTierAssociation() throws Exception {
        if (cleanDbRepository.tableExists("RI_SUB_TIER_ASSOCIATION")) {
            return cleanDbRepository.deleteTableDataByPk("ri_record", "ri_record_pk", "RI_SUB_TIER_ASSOCIATION", "ri_record_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSubTierAssoAudit() throws Exception {
        if (cleanDbRepository.tableExists("RI_SUB_TIER_ASSO_AUDIT")) {
            return cleanDbRepository.deleteTableDataByPk("ri_record", "ri_record_pk", "RI_SUB_TIER_ASSO_AUDIT", "ri_record_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRiSnMeas(String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_sn_meas")) {
            return cleanDbRepository.deleteTableDataByPkAndBU("ri_num_result", "num_result_sn", "ri_sn_meas", "num_result_sn", businessUnit);
        } else {
            return false;
        }
    }


    private boolean deleteFromGSkillLevelOverride(String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("g_skill_level_override")) {
            return cleanDbRepository.deleteFromGSkillOverride("RI_RESULT", "RI_RESULT_PK", "RI_RESULT", businessUnit);
        } else {
            return false;
        }
    }
}
