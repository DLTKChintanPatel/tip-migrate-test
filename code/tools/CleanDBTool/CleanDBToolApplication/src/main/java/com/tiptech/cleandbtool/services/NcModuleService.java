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
            success =  deleteFromNclineC(partNumber, businessUnit) && success;
            success =  deleteFromNclineCHist(partNumber, businessUnit) && success;
            success =  deleteFromNclineCls(partNumber, businessUnit) && success;
            success =  deleteFromNclineClsHist(partNumber, businessUnit) && success;
            success =  deleteFromNclineD(partNumber, businessUnit) && success;
            success =  deleteFromNclineDHist(partNumber, businessUnit) && success;
            success =  deleteFromNcAging(partNumber, businessUnit) && success;
            success =  deleteFromNcDisPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcDisPopupHist(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop6(partNumber, businessUnit) && success;
            success =  deleteFromNcConclusionPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcConclusionPopupHist(partNumber, businessUnit) && success;
            success =  deleteFromNcConcessionPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcDeviceHistoryPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcDeviceHistoryPopupHist(partNumber, businessUnit) && success;
            success =  deleteFromNcAppr(partNumber, businessUnit) && success;
            success =  deleteFromNcCaPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcClsPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcClsPopAppr(partNumber, businessUnit) && success;
            success =  deleteFromNcClsPopSerial(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop1(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop2(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop3(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop4(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop5(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop7(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop8(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop9(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop10(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop11(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop12(partNumber, businessUnit) && success;
            success =  deleteFromNcGenericPop13(partNumber, businessUnit) && success;
            success =  deleteFromNcDetailPop9(partNumber, businessUnit) && success;
            success =  deleteFromNcDetailPop11(partNumber, businessUnit) && success;
            success =  deleteFromNcDetailPop12(partNumber, businessUnit) && success;
            success =  deleteFromNcDisPop8(partNumber, businessUnit) && success;
            success =  deleteFromNcIdentPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcPdPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcPopup(partNumber, businessUnit) && success;
            success =  deleteFromNcSerialCls(partNumber, businessUnit) && success;
            success =  deleteFromNcSerialCreate(partNumber, businessUnit) && success;
            success =  deleteFromNcSerialDisp(partNumber, businessUnit) && success;
            success =  deleteFromNcSerialMaster(partNumber, businessUnit) && success;
            success =  deleteFromNcUnitNumbers(partNumber, businessUnit) && success;
            success =  deleteFromNcSubscriptionRelation(partNumber, businessUnit) && success;
            success =  deleteFromNcCustomData(partNumber, businessUnit) && success;
            success =  deleteFromNcHoldRel(partNumber, businessUnit) && success;
            success =  deleteFromNcHoldRelHist(partNumber, businessUnit) && success;
            success =  deleteFromNcMrbPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNcCompFailAnalysisPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNcFailureDataPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNcFailureLevelPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNcFailureLevelPopUpHist(partNumber, businessUnit) && success;
            success =  deleteFromNc5WhyPopUp(partNumber, businessUnit) && success;
            success =  deleteFromNc5WhyPopUpAudit(partNumber, businessUnit) && success;
            success =  deleteFromNcTaskPlan(partNumber, businessUnit) && success;
            success =  deleteFromNcTaskPlanHist(partNumber, businessUnit) && success;
            success =  deleteFromNcCustInterfacePopup(partNumber, businessUnit) && success;
            success =  deleteFromNcDispManager(partNumber, businessUnit) && success;
            success =  deleteFromNcDispManagerHist(partNumber, businessUnit) && success;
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

    private boolean deleteFromNclineC(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNclineCHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNclineCls(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNclineClsHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNclineD(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNclineDHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcAging(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcDisPopup(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcDisPopupHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcGenericPop6(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcConclusionPopup(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcConclusionPopupHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcConcessionPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_concession_popup")) {
            return cleanDbRepository.deleteTableData("nc_concession_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcDeviceHistoryPopup(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcDeviceHistoryPopupHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcAppr(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_appr")) {
            return cleanDbRepository.deleteTableData("nc_appr", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcCaPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_ca_popup")) {
            return cleanDbRepository.deleteTableData("nc_ca_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcClsPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_cls_popup")) {
            return cleanDbRepository.deleteTableData("nc_cls_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcClsPopAppr(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_cls_pop_appr")) {
            return cleanDbRepository.deleteTableData("nc_cls_pop_appr", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcClsPopSerial(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_cls_pop_serial")) {
            return cleanDbRepository.deleteTableData("nc_cls_pop_serial", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop1(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop1")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop1", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop2(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop2")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop2", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop3(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop3")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop3", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop4(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop4")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop4", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop5(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop5")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop5", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop7(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop7")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop7", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop8(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop8")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop8", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop9(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop9")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop9", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop10(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop10")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop10", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop11(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop11")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop11", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop12(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop12")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop12", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcGenericPop13(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_generic_pop13")) {
            return cleanDbRepository.deleteTableData("nc_generic_pop13", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcDetailPop9(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_detail_pop9")) {
            return cleanDbRepository.deleteTableData("nc_detail_pop9", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcDetailPop11(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_detail_pop11")) {
            return cleanDbRepository.deleteTableData("nc_detail_pop11", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcDetailPop12(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_detail_pop12")) {
            return cleanDbRepository.deleteTableData("nc_detail_pop12", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcDisPop8(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_dis_popup8")) {
            return cleanDbRepository.deleteTableData("nc_dis_popup8", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcIdentPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_ident_popup")) {
            return cleanDbRepository.deleteTableData("nc_ident_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcPdPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_pd_popup")) {
            return cleanDbRepository.deleteTableData("nc_pd_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcPopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_popup")) {
            return cleanDbRepository.deleteTableData("nc_popup", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcSerialCls(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_serial_cls")) {
            return cleanDbRepository.deleteTableData("nc_serial_cls", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcSerialCreate(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_serial_create")) {
            return cleanDbRepository.deleteTableData("nc_serial_create", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcSerialDisp(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_serial_disp")) {
            return cleanDbRepository.deleteTableData("nc_serial_disp", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcSerialMaster(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_serial_master")) {
            return cleanDbRepository.deleteTableData("nc_serial_master", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcUnitNumbers(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_unit_numbers")) {
            return cleanDbRepository.deleteTableData("nc_unit_numbers", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcSubscriptionRelation(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_subscription_relation")) {
            return cleanDbRepository.deleteTableData("nc_subscription_relation", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcCustomData(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcHoldRel(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_hold_rel")) {
            return cleanDbRepository.deleteTableData("nc_hold_rel", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcHoldRelHist(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("nc_hold_rel_hist")) {
            return cleanDbRepository.deleteTableData("nc_hold_rel_hist", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcMrbPopUp(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcCompFailAnalysisPopUp(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcFailureDataPopUp(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcFailureLevelPopUp(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcFailureLevelPopUpHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNc5WhyPopUp(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNc5WhyPopUpAudit(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcTaskPlan(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcTaskPlanHist(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcCustInterfacePopup(String partNumber, String businessUnit) throws Exception {
        if(cleanDbRepository.tableExists("NC_CUST_INTERFACE_POPUP")) {
            return cleanDbRepository.deleteTableData("NC_CUST_INTERFACE_POPUP", "NCSN", "NONCONFORM", "NC_PN", partNumber, businessUnit);
        } else {
            return false;
        }
    }

    private boolean deleteFromNcDispManager(String partNumber, String businessUnit) throws Exception {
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

    private boolean deleteFromNcDispManagerHist(String partNumber, String businessUnit) throws Exception {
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
