package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.repositories.CleanDbRepository;
import com.tiptech.cleandbtool.utils.Log;

public class RIModuleService {

    CleanDbRepository cleanDbRepository;

    public RIModuleService() {
        this.cleanDbRepository = new CleanDbRepository();
    }

    public boolean deleteFromRITables(String partNumber, String businessUnit) {
        try {
            boolean success = true;
            success =  deleteFromRIResult(partNumber, businessUnit) && success;
            success =  deleteFromRIResultAudit(partNumber, businessUnit) && success;
            success =  deleteFromRISrcResult(partNumber, businessUnit) && success;
            success =  deleteFromRISrcResultAudit(partNumber, businessUnit) && success;
            success =  deleteFromRICustomData(partNumber, businessUnit) && success;
            success =  deleteFromRISampHist(partNumber, businessUnit) && success;
            success =  deleteFromRIFirstRcptHist(partNumber, businessUnit) && success;
            success =  deleteFromRIDateCode(partNumber, businessUnit) && success;
            success =  deleteFromRIMaster(partNumber, businessUnit) && success;
            success =  deleteFromRIFirstArticle(partNumber, businessUnit) && success;
            success =  deleteFromRIFirstArticleAudit(partNumber, businessUnit) && success;
            success =  deleteFromRINumResult(partNumber, businessUnit) && success;
            success =  deleteFromRISerial(partNumber, businessUnit) && success;
            success =  deleteFromRISerialByReceiverNumber(partNumber, businessUnit) && success;
            success =  deleteFromRITime(partNumber, businessUnit) && success;
            success =  deleteFromRITransact(partNumber, businessUnit) && success;
            success =  deleteFromRITransactHist(partNumber, businessUnit) && success;
            success =  deleteFromRIReceiver(partNumber, businessUnit) && success;
            success =  deleteFromRIReceiverClause(partNumber, businessUnit) && success;
            success =  deleteFromRIPoDistribution(partNumber, businessUnit) && success;
            success =  deleteFromRIRecord(partNumber, businessUnit) && success;
            success =  deleteFromRIRecordAudit(partNumber, businessUnit) && success;
            success =  deleteFromRIPriority(partNumber, businessUnit) && success;
            success =  deleteFromRINumCustDataCalcHist() && success;
            success =  deleteFromRISampLevel() && success;
            success =  deleteFromRISampLevelHist() && success;
            success =  deleteFromRISubTierAssociation() && success;
            success =  deleteFromRISubTierAssoAudit() && success;
            success =  deleteFromRISnMeas(businessUnit) && success;
            success =  deleteFromGSkillLevelOverride(businessUnit) && success;
            return success;
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog(e.getMessage());
            return false;
        }
    }

    private boolean deleteFromRIResult(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromRIResultAudit(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromRISrcResult(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromRISrcResultAudit(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromRICustomData(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromRISampHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_samp_hist")) {
            return cleanDbRepository.deleteTableDataByPart("ri_samp_hist", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRIFirstRcptHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("RI_FIRST_RCPT_HIST")) {
            return cleanDbRepository.deleteTableDataByPart("RI_FIRST_RCPT_HIST", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRISkipLotHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("RI_SKIP_LOT_HIST")) {
            return cleanDbRepository.deleteTableDataByPart("RI_SKIP_LOT_HIST", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRIDateCode(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_date_code")) {
            return cleanDbRepository.deleteTableData("ri_date_code", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        }else {
            return false;
        }
    }

    private boolean deleteFromRIMaster(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_master")) {
            return cleanDbRepository.deleteTableDataByPart("ri_master", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRIFirstArticle(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_first_article")) {
            return cleanDbRepository.deleteTableData("ri_first_article", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRIFirstArticleAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_first_article_audit")) {
            return cleanDbRepository.deleteTableData("ri_first_article_audit", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRINumResult(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_num_result")) {
            return cleanDbRepository.deleteTableData("ri_num_result", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRIPriority(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_priority")) {
            return cleanDbRepository.deleteTableDataByPart("ri_priority", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRISerial(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_serial")) {
            return cleanDbRepository.deleteTableDataByPart("ri_serial", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRISerialByReceiverNumber(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_serial")) {
            return cleanDbRepository.deleteTableData("ri_serial", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRITime(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_time")) {
            return cleanDbRepository.deleteTableData("ri_time", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRITransact(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_transact")) {
            return cleanDbRepository.deleteTableData("ri_transact", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRITransactHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_transact_hist")) {
            return cleanDbRepository.deleteTableData("ri_transact_hist", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        }else {
            return false;
        }
    }

    private boolean deleteFromRIReceiver(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("sr_receiver")) {
            return cleanDbRepository.deleteTableData("sr_receiver", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRIReceiverClause(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_receiver_clause")) {
            return cleanDbRepository.deleteTableData("ri_receiver_clause", "RISN", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }



    private boolean deleteFromRIPoDistribution(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ri_po_distributions")) {
            return cleanDbRepository.deleteTableData("ri_po_distributions", "RECEIVER_NUM", "RI_RECORD", "PART_NUMBER", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromRIRecordAudit(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromRIRecord(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromRINumCustDataCalcHist() throws Exception {
        if (cleanDbRepository.tableExists("RI_NUM_CUST_DATA_CALC_HIST")) {
            return cleanDbRepository.deleteTableDataByPk("ri_num_result", "ri_num_result_fk", "RI_NUM_CUST_DATA_CALC_HIST", "ri_num_result_fk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRISampLevel() throws Exception {
        if (cleanDbRepository.tableExists("ri_samp_level")) {
            return cleanDbRepository.deleteTableDataByPk("ri_master", "ri_master_pk", "ri_samp_level", "ri_master_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRISampLevelHist() throws Exception {
        if (cleanDbRepository.tableExists("ri_samp_level_hist")) {
            return cleanDbRepository.deleteTableDataByPk("ri_master", "ri_master_pk", "ri_samp_level_hist", "ri_master_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRISubTierAssociation() throws Exception {
        if (cleanDbRepository.tableExists("RI_SUB_TIER_ASSOCIATION")) {
            return cleanDbRepository.deleteTableDataByPk("ri_record", "ri_record_pk", "RI_SUB_TIER_ASSOCIATION", "ri_record_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRISubTierAssoAudit() throws Exception {
        if (cleanDbRepository.tableExists("RI_SUB_TIER_ASSO_AUDIT")) {
            return cleanDbRepository.deleteTableDataByPk("ri_record", "ri_record_pk", "RI_SUB_TIER_ASSO_AUDIT", "ri_record_pk");
        } else {
            return false;
        }
    }

    private boolean deleteFromRISnMeas(String businessUnit) throws Exception {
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
