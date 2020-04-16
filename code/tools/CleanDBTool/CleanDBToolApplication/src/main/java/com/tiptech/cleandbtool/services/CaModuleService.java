package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.repositories.CleanDbRepository;
import com.tiptech.cleandbtool.utils.Log;

public class CaModuleService {

    CleanDbRepository cleanDbRepository;

    public CaModuleService() {
        this.cleanDbRepository = new CleanDbRepository();
    }

    public boolean deleteFromCaTables(String partNumber, String businessUnit) {
        try {
            boolean success = true;
            success =  deleteFromCalineCaCo(partNumber, businessUnit) && success;
            success =  deleteFromCalineCaCoHist(partNumber, businessUnit) && success;
            success =  deleteFromCalineCls(partNumber, businessUnit) && success;
            success =  deleteFromCalineClsHist(partNumber, businessUnit) && success;
            success =  deleteFromCalineD(partNumber, businessUnit) && success;
            success =  deleteFromCalineDHist(partNumber, businessUnit) && success;
            success =  deleteFromCaAging(partNumber, businessUnit) && success;
            success =  deleteFromCaAppr(partNumber, businessUnit) && success;
            success =  deleteFromCaClsPopup(partNumber, businessUnit) && success;
            success =  deleteFromCaLinkedDocuments(partNumber, businessUnit) && success;
            success =  deleteFromCaPopupCa(partNumber, businessUnit) && success;
            success =  deleteFromCaPopupCaCodes(partNumber, businessUnit) && success;
            success =  deleteFromCaGenericProp1(partNumber, businessUnit) && success;
            success =  deleteFromCaGenericProp2(partNumber, businessUnit) && success;
            success =  deleteFromCaBuyerGroup(partNumber, businessUnit) && success;
            success =  deleteFromCaConcessionPopup(partNumber, businessUnit) && success;
            success =  deleteFromCaConclustionPopup(partNumber, businessUnit) && success;
            success =  deleteFromCaConclusionPopupHist(partNumber, businessUnit) && success;
            success =  deleteFromCaEnvironmentPopup(partNumber, businessUnit) && success;
            success =  deleteFromCaEnvironmentWitness(partNumber, businessUnit) && success;
            success =  deleteFromCa5WhyPopup(partNumber, businessUnit) && success;
            success =  deleteFromCa5WhyPopupAudit(partNumber, businessUnit) && success;
            success =  deleteFromCA6MPopup(partNumber, businessUnit) && success;
            success =  deleteFromCA6MPopupCodesRel(partNumber, businessUnit) && success;
            success =  deleteFromGUiElementsRevisions(partNumber, businessUnit) && success;
            success =  deleteFromCaFollowupHist(partNumber, businessUnit) && success;
            success =  deleteFromCaTaskPlan(partNumber, businessUnit) && success;
            success =  deleteFromCaTaskPlanHist(partNumber, businessUnit) && success;
            success =  deleteFromCaSubscriptionRelation(partNumber, businessUnit) && success;
            success =  deleteFromCaCustomData(partNumber, businessUnit) && success;
            success =  deleteFromCorrectHist(partNumber, businessUnit) && success;
            success =  deleteFromCorrect(partNumber, businessUnit) && success;
            return success;
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog(e.getMessage());
            return false;
        }
    }

    private boolean deleteFromCalineCaCo(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("caline_ca_co")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "caline_ca_co", "cause_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ca_memo_text", "caline_ca_co", "correct_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("ca_memo_text", "caline_ca_co", "prevent_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_ca_co", "attach_grp_cause", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_ca_co", "attach_grp_ca", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_ca_co", "attach_grp_pa", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("caline_ca_co", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
                                } else {
                                    return false;
                                }
                            } else {
                                return false;
                            }
                        }else {
                            return false;
                        }
                    }else {
                        return false;
                    }
                }else {
                    return false;
                }
            }else {
                return false;
            }
        }else {
            return false;
        }
    }

    private boolean deleteFromCalineCaCoHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("caline_ca_co_hist")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_hist", "caline_ca_co_hist", "cause_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ca_memo_hist", "caline_ca_co_hist", "correct_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("ca_memo_hist", "caline_ca_co_hist", "prevent_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_ca_co_hist", "attach_grp_cause", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_ca_co_hist", "attach_grp_ca", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_ca_co_hist", "attach_grp_pa", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("caline_ca_co_hist", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
                                } else{
                                    return false;
                                }
                            } else{
                                return false;
                            }
                        } else{
                            return false;
                        }
                    } else{
                        return false;
                    }
                } else{
                    return false;
                }
            } else{
                return false;
            }
        } else{
            return false;
        }
    }

    private boolean deleteFromCalineCls(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("caline_cls")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "caline_cls", "closure_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_cls", "attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("caline_cls", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
                } else{
                    return false;
                }
            } else{
                return false;
            }
        } else{
            return false;
        }
    }

    private boolean deleteFromCalineClsHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("caline_cls_hist")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_hist", "caline_cls_hist", "closure_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_cls_hist", "attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("caline_cls_hist", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
                } else{
                    return false;
                }
            } else{
                return false;
            }
        } else{
            return false;
        }
    }

    private boolean deleteFromCalineD(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("caline_d")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "caline_d", "discrep_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ca_memo_text", "caline_d", "ERA_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("ca_memo_text", "caline_d", "CONTAIN_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_d", "attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_d", "era_attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_d", "contain_attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("caline_d", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
                                } else{
                                    return false;
                                }
                            } else{
                                return false;
                            }
                        } else{
                            return false;
                        }
                    } else{
                        return false;
                    }
                } else{
                    return false;
                }
            } else{
                return false;
            }
        } else{
            return false;
        }
    }

    private boolean deleteFromCalineDHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("caline_d_hist")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_hist", "caline_d_hist", "discrep_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ca_memo_hist", "caline_d_hist", "ERA_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("ca_memo_hist", "caline_d_hist", "CONTAIN_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_d_hist", "attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_d_hist", "era_attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "caline_d_hist", "contain_attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("caline_d_hist", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
                                } else{
                                    return false;
                                }
                            } else{
                                return false;
                            }
                        } else{
                            return false;
                        }
                    } else{
                        return false;
                    }
                } else{
                    return false;
                }
            } else{
                return false;
            }
        } else{
            return false;
        }
    }

    private boolean deleteFromCaAging(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_aging")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "ca_aging", "aging_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("ca_aging", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromCaAppr (String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_appr")) {
            return cleanDbRepository.deleteTableData("ca_appr", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaClsPopup (String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_cls_popup")) {
            return cleanDbRepository.deleteTableData("ca_cls_popup", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaLinkedDocuments (String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_linked_documents")) {
            return cleanDbRepository.deleteTableData("ca_linked_documents", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaPopupCa (String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_popup_ca")) {
            return cleanDbRepository.deleteTableData("ca_popup_ca", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaPopupCaCodes (String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_popup_ca_codes")) {
            return cleanDbRepository.deleteTableData("ca_popup_ca_codes", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaGenericProp1 (String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_generic_pop1")) {
            return cleanDbRepository.deleteTableData("ca_generic_pop1", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaGenericProp2(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_generic_pop2")) {
            return cleanDbRepository.deleteTableData("ca_generic_pop2", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaBuyerGroup(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_buyer_popup")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "ca_buyer_popup", "BUYER_NOTES_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "ca_buyer_popup", "ATTACHMENT_GRP", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ca_buyer_popup", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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

    private boolean deleteFromCaConcessionPopup(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_concession_popup")) {
            return cleanDbRepository.deleteTableData("ca_concession_popup", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaConclustionPopup(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("CA_CONCLUSION_POPUP")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_CONCLUSION_POPUP", "COMMENTS_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "CA_CONCLUSION_POPUP", "ATTACHMENT_GRP", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("CA_CONCLUSION_POPUP", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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

    private boolean deleteFromCaConclusionPopupHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("CA_CONCLUSION_POPUP_HIST")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_CONCLUSION_POPUP_HIST", "COMMENTS_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "CA_CONCLUSION_POPUP_HIST", "ATTACHMENT_GRP", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("CA_CONCLUSION_POPUP_HIST", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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

    private boolean deleteFromCaEnvironmentPopup(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("CA_ENVIRONMENT_POPUP")) {
            return cleanDbRepository.deleteTableData("CA_ENVIRONMENT_POPUP", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }


    private boolean deleteFromCaEnvironmentWitness(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("CA_ENVIRONMENT_WITNESS")) {
            return cleanDbRepository.deleteTableData("CA_ENVIRONMENT_WITNESS", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCa5WhyPopup(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("CA_5WHY_POPUP")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP", "WHY_1_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP", "WHY_2_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP", "WHY_3_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP", "WHY_4_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP", "WHY_5_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP", "ROOT_CAUSE_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("CA_5WHY_POPUP", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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

    private boolean deleteFromCa5WhyPopupAudit(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("CA_5WHY_POPUP_AUDIT")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP_AUDIT", "WHY_1_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP_AUDIT", "WHY_2_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP_AUDIT", "WHY_3_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP_AUDIT", "WHY_4_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP_AUDIT", "WHY_5_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteMemoText("ca_memo_text", "CA_5WHY_POPUP_AUDIT", "ROOT_CAUSE_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("CA_5WHY_POPUP_AUDIT", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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

    private boolean deleteFromCA6MPopup(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("CA_6M_POPUP")) {
            return cleanDbRepository.deleteTableData("CA_6M_POPUP", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCA6MPopupCodesRel(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("CA_6M_POPUP_CODES_REL")) {
            return cleanDbRepository.deleteTableDataByPk("CA_6M_POPUP", "CA_6M_POPUP_PK", "CA_6M_POPUP_CODES_REL", "CA_6M_POPUP_PK");
        } else {
            return false;
        }
    }

    private boolean deleteFromGUiElementsRevisions(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("G_UI_ELEMENTS_REVISIONS")) {
            return  cleanDbRepository.deleteTableDataByPkModuleAndBU("CORRECT", "CASN", "CA_PN", "G_UI_ELEMENTS_REVISIONS", "MODULE_SN", "MODULE_NAME", "CA", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaFollowupHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_followup_hist")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_hist", "ca_followup_hist", "followup_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("ca_followup_hist", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromCaTaskPlan(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_task_plan")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "ca_task_plan", "task_plan_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "ca_task_plan", "attach_grp_task_plan", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ca_task_plan", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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


    private boolean deleteFromCaTaskPlanHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_task_plan_hist")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "ca_task_plan_hist", "task_plan_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "ca_task_plan_hist", "attach_grp_task_plan", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ca_task_plan_hist", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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

    private boolean deleteFromCaSubscriptionRelation(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_subscription_relation")) {
            return cleanDbRepository.deleteTableData("ca_subscription_relation", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromCaCustomData(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("ca_custom_data")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "ca_custom_data", "text_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "ca_custom_data", "attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ca_custom_data", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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

    private boolean deleteFromCorrectHist(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("correct_hist")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "correct_hist", "followup_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ca_memo_text", "correct_hist", "approval_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("ca_memo_text", "correct_hist", "EFFECT_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "correct_hist", "attach_grp_flw", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "correct_hist", "attach_grp_appr", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "correct_hist", "effect_attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("correct_hist", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit);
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

    private boolean deleteFromCorrect(String partNumber, String businessUnit) throws Exception {
        if (cleanDbRepository.tableExists("correct")) {
            if (cleanDbRepository.deleteMemoText("ca_memo_text", "correct", "followup_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("ca_memo_text", "correct", "approval_mtsn", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("ca_memo_text", "correct", "EFFECT_MTSN", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "correct", "attach_grp_flw", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "correct", "attach_grp_appr", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteAttachCrit("ca_crit_attach", "ca_grp_to_attach", "correct", "effect_attachment_grp", "CASN", "CORRECT", "CA_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableDataByPart("correct", "CA_PN", partNumber, businessUnit);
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

