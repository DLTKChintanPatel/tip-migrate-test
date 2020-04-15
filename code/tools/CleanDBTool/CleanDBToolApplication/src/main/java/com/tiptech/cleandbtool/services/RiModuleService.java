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

//    private boolean deleteFromRiNumCustDataCalcHist(String partNumber, String businessUnit) throws Exception {
//        if cleanDbRepository.tableExists("RI_NUM_CUST_DATA_CALC_HIST") {
//            Delete From RI_NUM_CUST_DATA_CALC_HIST where ri_num_result_fk not in (select ri_num_result_pk from ri_num_result);
//        }else {
//            return false;
//        }
//    }

//    private boolean deleteFromRiNumResult(String partNumber, String businessUnit) throws Exception {
//        if cleanDbRepository.tableExists("ri_sn_meas") {
//            Delete From ri_sn_meas where num_result_sn not in (select num_result_sn from ri_num_result where business_unit = :businessUnit) and business_unit = :businessUnit;
//        }else {
//            return false;
//        }
//    }


//    private boolean deleteFromRiSampLevel(String partNumber, String businessUnit) throws Exception {
//        if (cleanDbRepository.tableExists("ri_samp_level")) {
//            Delete From ri_samp_level where ri_master_pk not in (select ri_master_pk from ri_master);
//        } else {
//            return false;
//        }
//    }

//    private boolean deleteFromRiSampLevelHist(String partNumber, String businessUnit) throws Exception {
//        if (cleanDbRepository.tableExists("ri_samp_level_hist")) {
//            Delete From ri_samp_level_hist where ri_master_pk not in (select ri_master_pk from ri_master);
//        } else {
//            return false;
//        }
//    }

//    private boolean deleteFromRiSampLevelHist(String partNumber, String businessUnit) throws Exception {
//        if (cleanDbRepository.tableExists("RI_SUB_TIER_ASSOCIATION")) {
//            Delete From RI_SUB_TIER_ASSOCIATION where ri_record_pk not in (select ri_record_pk from ri_record);
//        } else {
//            return false;
//        }
//    }

//    private boolean deleteFromRiSampLevelHist(String partNumber, String businessUnit) throws Exception {
//        if (cleanDbRepository.tableExists("RI_SUB_TIER_ASSO_AUDIT")) {
//            Delete From RI_SUB_TIER_ASSO_AUDIT where ri_master_pk not in (select ri_record_pk from ri_record);
//        } else {
//            return false;
//        }
//    }

//    private boolean deleteFromRiSampLevelHist(String partNumber, String businessUnit) throws Exception {
//        if cleanDbRepository.tableExists('g_skill_level_override') {
//              Delete From G_MEMO_TEXT Where mtsn in (select override_mtsn from g_skill_level_override where mod_link_from = 'RI_RESULT' and business_unit = :businessUnit and MOD_LINK_PK NOT IN (Select RI_RESULT_PK From RI_RESULT Where BUSINESS_UNIT = :businessUnit)) and business_unit = :businessUnit;
//
//              delete from g_crit_attach where at_sn in (select at_sn from g_grp_to_attach where attachment_grp in (select override_attachment_grp from g_skill_level_override where mod_link_from = 'RI_RESULT' and business_unit = :BusinessUnit and MOD_LINK_PK NOT IN (Select RI_RESULT_PK From RI_RESULT Where BUSINESS_UNIT = :businessUnit)) and business_unit = :BusinessUnit) and business_unit = :BusinessUnit;
//
//              delete from g_grp_to_attach where attachment_grp in (select override_attachment_grp from g_skill_level_override where mod_link_from = 'RI_RESULT' and business_unit = :BusinessUnit and MOD_LINK_PK NOT IN (Select RI_RESULT_PK From RI_RESULT Where BUSINESS_UNIT = :businessUnit)) and business_unit = :BusinessUnit;
//
//              delete from g_skill_level_override where mod_link_from = 'RI_RESULT' and business_unit = :BusinessUnit and MOD_LINK_PK NOT IN (Select RI_RESULT_PK From RI_RESULT Where BUSINESS_UNIT = :businessUnit);
//
//          } else {
//                return false;
//    }


}
