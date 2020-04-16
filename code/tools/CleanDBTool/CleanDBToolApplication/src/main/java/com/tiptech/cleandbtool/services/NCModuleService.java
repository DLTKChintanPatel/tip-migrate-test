package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.repositories.CleanDbRepository;
import com.tiptech.cleandbtool.utils.Log;

public class NCModuleService {

    CleanDbRepository cleanDbRepository;

    public NCModuleService() {
        this.cleanDbRepository = new CleanDbRepository();
    }

    public boolean deleteFromNCTables(String partNumber, String businessUnit) {
        try {
            boolean success = true;
            success =  deleteFromNCLine(partNumber, businessUnit) && success;
            success =  deleteFromNClienHist(partNumber, businessUnit) && success;
            success =  deleteFromNClineC(partNumber, businessUnit) && success;
            success =  deleteFromNClineCHist(partNumber, businessUnit) && success;
            success =  deleteFromNClineCls(partNumber, businessUnit) && success;
            success =  deleteFromNClineClsHist(partNumber, businessUnit) && success;
            success =  deleteFromNClineD(partNumber, businessUnit) && success;
            success =  deleteFromNClineDHist(partNumber, businessUnit) && success;
            success =  deleteFromNCAging(partNumber, businessUnit) && success;
            success =  deleteFromNCDisPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCDisPopupHist(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop6(partNumber, businessUnit) && success;
            success =  deleteFromNCConclusionPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCConclusionPopupHist(partNumber, businessUnit) && success;
            success =  deleteFromNCConcessionPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCDeviceHistoryPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCDeviceHistoryPopupHist(partNumber, businessUnit) && success;
            success =  deleteFromNCAppr(partNumber, businessUnit) && success;
            success =  deleteFromNCCaPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCClsPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCClsPopAppr(partNumber, businessUnit) && success;
            success =  deleteFromNCClsPopSerial(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop1(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop2(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop3(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop4(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop5(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop7(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop8(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop9(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop10(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop11(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop12(partNumber, businessUnit) && success;
            success =  deleteFromNCGenericPop13(partNumber, businessUnit) && success;
            success =  deleteFromNCDetailPop9(partNumber, businessUnit) && success;
            success =  deleteFromNCDetailPop11(partNumber, businessUnit) && success;
            success =  deleteFromNCDetailPop12(partNumber, businessUnit) && success;
            success =  deleteFromNCDisPop8(partNumber, businessUnit) && success;
            success =  deleteFromNCIdentPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCPdPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCPopup(partNumber, businessUnit) && success;
            success =  deleteFromNCSerialCls(partNumber, businessUnit) && success;
            success =  deleteFromNCSerialCreate(partNumber, businessUnit) && success;
            success =  deleteFromNCSerialDisp(partNumber, businessUnit) && success;
            success =  deleteFromNCSerialMaster(partNumber, businessUnit) && success;
            success =  deleteFromNCUnitNumbers(partNumber, businessUnit) && success;
            success =  deleteFromNCSubscriptionRelation(partNumber, businessUnit) && success;
            success =  deleteFromNCCustomData(partNumber, businessUnit) && success;
            success =  deleteFromNCHoldRel(partNumber, businessUnit) && success;
            success =  deleteFromNCHoldRelHist(partNumber, businessUnit) && success;
            success =  deleteFromNCMrbPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNCCompFailAnalysisPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNCFailureDataPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNCFailureLevelPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNCFailureLevelPopUpHist(partNumber, businessUnit) && success;
            success =  deleteFromNC5WhyPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNC5WhyPopUpAudit(partNumber, businessUnit) && success;
            success =  deleteFromNCTaskPlan(partNumber, businessUnit) && success;
            success =  deleteFromNCTaskPlanHist(partNumber, businessUnit) && success;
            success =  deleteFromNCCustInterfacePopup(partNumber, businessUnit) && success;
            success =  deleteFromNCDispManager(partNumber, businessUnit) && success;
            success =  deleteFromNCDispManagerHist(partNumber, businessUnit) && success;
            success =  deleteFromGUiElementsRevision(partNumber, businessUnit) && success;
            success =  deleteFromNonconfromHist(partNumber, businessUnit) && success;
            success =  deleteFromNonconfrom(partNumber, businessUnit) && success;
            return success;
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog(e.getMessage());
            return false;
        }
    }

    private boolean deleteFromNCLine(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNClienHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNClineC(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("ncline_c")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "ncline_c", "correct_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "ncline_c", "cause_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_c", "attach_grp_cause", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_c", "attach_grp_ca", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            return cleanDbRepository.deleteTableData("ncline_c", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNClineCHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("ncline_c_hist")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_hist", "ncline_c_hist", "correct_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_hist", "ncline_c_hist", "cause_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_c_hist", "attach_grp_cause", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_c_hist", "attach_grp_ca", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            return cleanDbRepository.deleteTableData("ncline_c_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNClineCls(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("ncline_cls")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "ncline_cls", "close_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_cls", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ncline_cls", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNClineClsHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("ncline_cls_hist")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_hist", "ncline_cls_hist", "close_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_cls_hist", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ncline_cls_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNClineD(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("ncline_d")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "ncline_d", "disp_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_d", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ncline_d", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNClineDHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("ncline_d_hist")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_hist", "ncline_d_hist", "disp_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "ncline_d_hist", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("ncline_d_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCAging(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_aging")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_aging", "aging_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("nc_aging", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromNCDisPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_dis_popup")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_dis_popup", "mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("nc_dis_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromNCDisPopupHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_dis_popup_hist")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_hist", "nc_dis_popup_hist", "mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                return cleanDbRepository.deleteTableData("nc_dis_popup_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop6(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop6")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_generic_pop6", "charastic_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_generic_pop6", "extent_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("nc_generic_pop6", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCConclusionPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_conclusion_popup")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_conclusion_popup", "comments_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "nc_conclusion_popup", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("nc_conclusion_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCConclusionPopupHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_conclusion_popup_hist")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_conclusion_popup_hist", "comments_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "nc_conclusion_popup_hist", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("nc_conclusion_popup_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCConcessionPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_concession_popup")) {
            return cleanDbRepository.deleteTableData("nc_concession_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCDeviceHistoryPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_device_history_popup")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_device_history_popup", "comments_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "nc_device_history_popup", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("nc_device_history_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCDeviceHistoryPopupHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_device_history_popup_hist")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_device_history_popup_hist", "comments_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "nc_device_history_popup_hist", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("nc_device_history_popup_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCAppr(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_appr")) {
            return cleanDbRepository.deleteTableData("nc_appr", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCCaPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_ca_popup")) {
            return cleanDbRepository.deleteTableData("nc_ca_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCClsPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_cls_popup")) {
            return cleanDbRepository.deleteTableData("nc_cls_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCClsPopAppr(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_cls_pop_appr")) {
            return cleanDbRepository.deleteTableData("nc_cls_pop_appr", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCClsPopSerial(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_cls_pop_serial")) {
            return cleanDbRepository.deleteTableData("nc_cls_pop_serial", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop1(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop1")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop1", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop2(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop2")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop2", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop3(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop3")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop3", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop4(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop4")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop4", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop5(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop5")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop5", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop7(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop7")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop7", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop8(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop8")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop8", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop9(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop9")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop9", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop10(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop10")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop10", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop11(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop11")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop11", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop12(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop12")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop12", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCGenericPop13(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop13")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop13", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCDetailPop9(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_detail_pop9")) {
            return cleanDbRepository.deleteTableData("nc_detail_pop9", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCDetailPop11(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_detail_pop11")) {
            return cleanDbRepository.deleteTableData("nc_detail_pop11", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCDetailPop12(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_detail_pop12")) {
            return cleanDbRepository.deleteTableData("nc_detail_pop12", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCDisPop8(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_dis_popup8")) {
            return cleanDbRepository.deleteTableData("nc_dis_popup8", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCIdentPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_ident_popup")) {
            return cleanDbRepository.deleteTableData("nc_ident_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCPdPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_pd_popup")) {
            return cleanDbRepository.deleteTableData("nc_pd_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_popup")) {
            return cleanDbRepository.deleteTableData("nc_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCSerialCls(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_serial_cls")) {
            return cleanDbRepository.deleteTableData("nc_serial_cls", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCSerialCreate(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_serial_create")) {
            return cleanDbRepository.deleteTableData("nc_serial_create", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCSerialDisp(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_serial_disp")) {
            return cleanDbRepository.deleteTableData("nc_serial_disp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCSerialMaster(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_serial_master")) {
            return cleanDbRepository.deleteTableData("nc_serial_master", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCUnitNumbers(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_unit_numbers")) {
            return cleanDbRepository.deleteTableData("nc_unit_numbers", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCSubscriptionRelation(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_subscription_relation")) {
            return cleanDbRepository.deleteTableData("nc_subscription_relation", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCCustomData(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_custom_data")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_custom_data", "text_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "nc_custom_data", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("nc_custom_data", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCHoldRel(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_hold_rel")) {
            return cleanDbRepository.deleteTableData("nc_hold_rel", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCHoldRelHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_hold_rel_hist")) {
            return cleanDbRepository.deleteTableData("nc_hold_rel_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCMrbPopUp(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_MRB_POPUP")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_MRB_POPUP", "comments_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_MRB_POPUP", "attachment_grp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("NC_MRB_POPUP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCCompFailAnalysisPopUp(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_COMP_FAIL_ANALYSIS_POPUP")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_COMP_FAIL_ANALYSIS_POPUP", "CONCLUSION_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_COMP_FAIL_ANALYSIS_POPUP", "ASSEMBLY_FAULT_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_COMP_FAIL_ANALYSIS_POPUP", "TROUBLESHOOT_STEPS_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_COMP_FAIL_ANALYSIS_POPUP", "SUSPECT_COMP_FAULT_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_COMP_FAIL_ANALYSIS_POPUP", "COMMENT1_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_COMP_FAIL_ANALYSIS_POPUP", "COMMENT2_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("NC_COMP_FAIL_ANALYSIS_POPUP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCFailureDataPopUp(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_FAILURE_DATA_POPUP")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_FAILURE_DATA_POPUP", "FINDING_DESC_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_FAILURE_DATA_POPUP", "FINAL_RESOLUTION_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_FAILURE_DATA_POPUP", "FINDING_DESC_ATTACH_GRP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_FAILURE_DATA_POPUP", "FINAL_RESOLUTION_ATTACH_GRP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            return cleanDbRepository.deleteTableData("NC_FAILURE_DATA_POPUP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCFailureLevelPopUp(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_FAILURE_LEVEL_POPUP")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_FAILURE_LEVEL_POPUP", "SUB_LVL_FAILURE_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_FAILURE_LEVEL_POPUP", "COMP_LVL_FAILURE_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_FAILURE_LEVEL_POPUP", "ADD_COMMENTS_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_FAILURE_LEVEL_POPUP", "SUB_LVL_ATTACHMENT_GRP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_FAILURE_LEVEL_POPUP", "COMP_LVL_ATTACHMENT_GRP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_FAILURE_LEVEL_POPUP", "ADD_ATTACHMENT_GRP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("NC_FAILURE_LEVEL_POPUP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCFailureLevelPopUpHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_FAILURE_LEVEL_POPUP_HIST")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_FAILURE_LEVEL_POPUP_HIST", "SUB_LVL_FAILURE_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_FAILURE_LEVEL_POPUP_HIST", "COMP_LVL_FAILURE_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_FAILURE_LEVEL_POPUP_HIST", "ADD_COMMENTS_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_FAILURE_LEVEL_POPUP_HIST", "SUB_LVL_ATTACHMENT_GRP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_FAILURE_LEVEL_POPUP_HIST", "COMP_LVL_ATTACHMENT_GRP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_FAILURE_LEVEL_POPUP_HIST", "ADD_ATTACHMENT_GRP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("NC_FAILURE_LEVEL_POPUP_HIST", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNC5WhyPopUp(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_5WHY_POPUP")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP", "WHY_1_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP", "WHY_2_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP", "WHY_3_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP", "WHY_4_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP", "WHY_5_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP", "ROOT_CAUSE_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("NC_5WHY_POPUP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNC5WhyPopUpAudit(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_5WHY_POPUP_AUDIT")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP_AUDIT", "WHY_1_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP_AUDIT", "WHY_2_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP_AUDIT", "WHY_3_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP_AUDIT", "WHY_4_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP_AUDIT", "WHY_5_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_5WHY_POPUP_AUDIT", "ROOT_CAUSE_MTSN", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                                    return cleanDbRepository.deleteTableData("NC_5WHY_POPUP_AUDIT", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCTaskPlan(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_task_plan")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_task_plan", "task_plan_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "nc_task_plan", "attach_grp_task_plan", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("nc_task_plan", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCTaskPlanHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_task_plan_hist")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "nc_task_plan_hist", "task_plan_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "nc_task_plan_hist", "attach_grp_task_plan", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    return cleanDbRepository.deleteTableData("nc_task_plan_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCCustInterfacePopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_CUST_INTERFACE_POPUP")) {
            return cleanDbRepository.deleteTableData("NC_CUST_INTERFACE_POPUP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNCDispManager(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_DISP_MANAGER")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_DISP_MANAGER", "action_needed_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_DISP_MANAGER", "action_taken_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_DISP_MANAGER", "attachment_grp_action_needed", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_DISP_MANAGER", "attachment_grp_action_taken", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            return cleanDbRepository.deleteTableData("NC_DISP_MANAGER", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromNCDispManagerHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_DISP_MANAGER_HIST")) {
            if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_DISP_MANAGER_HIST", "action_needed_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                if (cleanDbRepository.deleteMemoText("nc_memo_text", "NC_DISP_MANAGER_HIST", "action_taken_mtsn", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                    if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_DISP_MANAGER_HIST", "attachment_grp_action_needed", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                        if (cleanDbRepository.deleteAttachCrit("nc_crit_attach", "nc_grp_to_attach", "NC_DISP_MANAGER_HIST", "attachment_grp_action_taken", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit)) {
                            return cleanDbRepository.deleteTableData("NC_DISP_MANAGER_HIST", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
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

    private boolean deleteFromGUiElementsRevision(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("G_UI_ELEMENTS_REVISIONS")) {
            return cleanDbRepository.deleteTableDataByPkModuleAndBU("NONCONFORM", "NCSN", "NC_PN", "G_UI_ELEMENTS_REVISIONS", "MODULE_SN", "MODULE_NAME", "NC", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNonconfromHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nonconform_hist")) {
            return cleanDbRepository.deleteTableData("nonconform_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNonconfrom(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nonconform")) {
            return cleanDbRepository.deleteTableDataByPart("nonconform", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }
}
