import { isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils"
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types"
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"
import { TipGridColumn } from "../../grid/grid.types";

export const ncFailureLevelPopup: TipPopupUiElement = {
    "popupId":      62,
    "popupTitle":   "NC_FAILURE_LEVEL_POPUP_TITLE",
    "popupAuditTitle":  "NC_FAILURE_LEVEL_POPUP_HISTORY_TITLE",
    "model":        "ncFailureLevelPopupDTOList",
    "moduleType":   "NC",
    "auditTrail":   true,
    "elements":     [] as TipQaUiElement[],

    prepareElements (self: TipPopupComponent, isFromAuditTrail: boolean = false): void {
        const dataSource = isFromAuditTrail ? self.currentPopupHistData : self.currentPopupData;
        const dataSourceName = isFromAuditTrail ? "currentPopupHistData" : "currentPopupData";
        const isReadOnly = self.screenIsViewOnly || isFromAuditTrail;

        const params = {
            dataSource,
            dataSourceName,
            isReadOnly,
            isRequired: self.isRequired,
            changeFunc: self.dataModified.bind(self),
            openPartNumberFindForm: self.openPartNumberFindForm.bind(self),
            openDefectCodeFindForm: self.openDefectCodeFindForm.bind(self),
            openCauseCodeFindForm: self.openCauseCodeFindForm.bind(self),
        };

        this.elements = [
            isFromAuditTrail ? {isVisible: false} : getHeaderGrouBox(params),
            isFromAuditTrail ? {isVisible: false} : getUnitLevelFailureGroupBox(params),
            isFromAuditTrail ? {isVisible: false} : getCommentBox({...params, isReadOnly: true}, "unitLevelFailureComment", "unitLevelFailureComment"),
            getSubAssemplyLevelFailureGroupBox(params),
            getCommentBox({...params, changeFunc: self.textAreaFieldEdited.bind(self, "subLvlFailureRevised")}, "subAssemblyLevelFailureCmnt", "subLvlFailureDesc"),
            getComponentLevelFailureGroupBox(params),
            getCommentBox({...params, changeFunc: self.textAreaFieldEdited.bind(self, "compLvlFailureRevised")}, "componentLevelFailureCmnt", "compLvlFailureDesc"),
            getFaultCorrectedGroupBox(params),
            getCommentBox({...params, changeFunc: self.textAreaFieldEdited.bind(self, "addCommentsRevised")}, "additionalComment", "additionalCommentText", "ADDITIONAL_COMMENTS"),
        ]         
    },

    getAuditGridColumns (lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
                "id":           "revision",
                "alignment":    "center",
                "dataField":    "revision",
                "caption":      lang['REVISION'],
                "allowEditing": false
            },
            {
                "id":           "dateRevised",
                "alignment":    "center",
                "dataField":    "dateModified",
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false
            },
            {
                "id":           "revisedBy",
                "alignment":    "center",
                "dataField":    "revisedBy",
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            },
            {
                "id":           "subLvlFailureRevised",
                "alignment":    "center",
                "dataField":    "subLvlFailureRevised",
                "caption":      lang['SUB_ASSEMBLY_LEVEL_FAILURE_REVISED'],
                "allowEditing": false
            },            
            {
                "id":           "compLvlFailureRevised",
                "alignment":    "center",
                "dataField":    "compLvlFailureRevised",
                "caption":      lang['COMPONENT_LEVEL_FAILURE_REVISED'],
                "allowEditing": false
            },
            {
                "id":           "addCommentsRevised",
                "alignment":    "center",
                "dataField":    "addCommentsRevised",
                "caption":      lang['ADDITIONAL_COMMENTS_REVISED'],
                "allowEditing": false
            },
        ];

        return columns;
    }
}

function getCommentBox (params: any, id: string, bindValue: string, label?: string): TipQaUiElement {
    return {
        "id":                   id,
        "elementType":          "tippopupgroupbox",
        "isVisible":            true,
        "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        "displayGrouBoxTitle":  isNullOrEmptyString(label) ? "FAILURE_DESCRIPTION" : label,
        "subElements": [
            {
                "id":                   bindValue,
                "elementType":          "tippopuptextarea",
                "displayLabelID":       "",
                "isVisible":            true,
                "isReadOnly":           params.isReadOnly,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            bindValue,
                "ngChangeEvent":        params.changeFunc,
                "height":               "150px",
                "cssClass":             "col-sm-12 form-control",
                "cssStyleTipQaUiLabel": {width: 0},
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
                "cssStyleParent":       {padding: 0}
            }
        ]
    }
}

function getHeaderGrouBox (params: any): TipQaUiElement {
    return {
        "id":                   "headerGroupBox",
        "elementType":          "tippopupgroup",
        "isVisible":            true,                
        "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'margin-top': '2px'},
        "cssClassParent":       "col-sm-12 form-inline tip-pop-up-parent-div",
        "subElements":          [ 
                    {
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           params.dataSource,
                        "dataSourceName":       params.dataSourceName,
                        "bindValue":            "letterAndLine",
                        "ngChangeEvent":        params.changeFunc,
                        "cssClass":             "col-sm-8 form-control tip-pop-box-width-50",
                        "cssClassLabel":        "col-sm-4 padding-left-none",
                        "cssClassParent":       "col-sm-2 form-inline padding-left-none"
                    },
                    {
                        "id":                   "ncPopRevGroupBox",
                        "elementType":          "tippopupgroupbox",
                        "isVisible":            true,
                        "cssClassParent":       "col-sm-10 tip-pop-up-parent-div form-inline",
                        "displayGrouBoxTitle":  "REVISION",
                        "subElements": [
                            {
                                "id":                   "revision",
                                "elementType":          "tippopupnumber",
                                "displayLabelID":       "REVISION",
                                "isVisible":            true,
                                "drawRedBorder":        false,
                                "isReadOnly":           true,
                                "dataSource":           params.dataSource,
                                "dataSourceName":       params.dataSourceName,
                                "bindValue":            "revision",
                                "ngChangeEvent":        params.changeFunc,
                                "cssClass":             "col-sm-5 form-control tip-pop-box-width-20",
                                "cssClassLabel":        "col-sm-3",
                                "cssClassParent":       "col-sm-8 tip-pop-up-parent-div"
                            },
                            {
                                "id":                   "dateRevised",
                                "elementType":          "tippopupinput",
                                "displayLabelID":       "DATE_REVISED",
                                "isVisible":            true,
                                "drawRedBorder":        false,
                                "isReadOnly":           true,
                                "dataSource":           params.dataSource,
                                "dataSourceName":       params.dataSourceName,
                                "bindValue":            "dateModified",
                                "ngChangeEvent":        params.changeFunc,
                                "cssClass":             "col-sm-8 form-control tip-pop-box-width-60",
                                "cssClassLabel":        "col-sm-4 padding-left-none",
                                "cssClassParent":       "col-sm-6 form-inline"
                            },
                            {
                                "id":                   "revisedBy",
                                "elementType":          "tippopupinput",
                                "displayLabelID":       "REVISED_BY",
                                "isVisible":            true,
                                "drawRedBorder":        false,
                                "isReadOnly":           true,
                                "dataSource":           params.dataSource,
                                "dataSourceName":       params.dataSourceName,
                                "bindValue":            "whoModified",
                                "ngChangeEvent":        params.changeFunc,
                                "cssClass":             "col-sm-8 form-control tip-pop-box-width-60",
                                "cssClassLabel":        "col-sm-4 padding-left-none",
                                "cssClassParent":       "col-sm-6 form-inline"
                            },
                        ],
                    }
                ]
    }
}

function getUnitLevelFailureGroupBox (params: any): TipQaUiElement {
    return {
        "id":                   "ncUnitLevlFailureGroupBox",
        "elementType":          "tippopupgroupbox",
        "isVisible":            true,
        "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        "displayGrouBoxTitle":  "UNIT_LEVEL_FAILURE",
        "subElements": [
            {
                "id":                   "serialNumber",
                "elementType":          "tippopupinput",
                "displayLabelID":       "SERIAL_NUMBER",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "serialNumber",
                "ngChangeEvent":        params.changeFunc,
                "cssClass":             "col-sm-7 form-control tip-pop-box-width-60",
                "cssClassLabel":        "col-sm-4 padding-left-none",
                "cssClassParent":       "col-sm-5 form-inline padding-side-none"
            },
            {
                "id":                   "defectCode",
                "elementType":          "tippopupinput",
                "displayLabelID":       "DEFECT_CODE",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "defectCode",
                "ngChangeEvent":        params.changeFunc,
                "cssClass":             "col-sm-5 form-control tip-pop-box-width-50",
                "cssClassLabel":        "col-sm-5 tip-pop-box-width-45 padding-left-none",
                "cssClassParent":       "col-sm-3 form-inline padding-side-none"
            },
            {
                "id":                   "defectCodeDesc",
                "elementType":          "tippopupinput",
                "displayLabelID":       "",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "defectCodeDesc",
                "ngChangeEvent":        params.changeFunc,
                "cssClass":             "col-sm-12 form-control tip-pop-box-width-90",
                "cssStyleTipQaUiLabel": {width: 0},
                "cssClassParent":       "col-sm-4 form-inline padding-side-none",
            },                    
        ],
    }
}

function getSubAssemplyLevelFailureGroupBox (params: any): TipQaUiElement {
    return {
        "id":                   "ncSubAssemblyLvlFailureGroupBox",
        "elementType":          "tippopupgroupbox",
        "isVisible":            true,
        "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        "displayGrouBoxTitle":  "SUB_ASSEMBLY_LEVEL_FAILURE",
        "subElements": [
            {
                "id":                   "subDefectCode",
                "elementType":          "tippopupsearchableinput",
                "displayLabelID":       "DEFECT_CODE",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           params.isReadOnly,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "subLvlDefectCode",
                "ngChangeEvent":        params.changeFunc,
                "ngClickEvent":         () => params.openDefectCodeFindForm("subLvlDefectCode", "subLvlDefectCodeDesc"),
                "maxlength":            8,
                "iconPosition":         "tip-pop-up-icon-position-3",
                "cssClass":             "col-sm-7 tip-pop-box-width-55 form-inline form-control",
                "cssClassLabel":        "col-sm-5",
                "cssClassParent":       "col-sm-5 form-inline tip-pop-up-parent-div padding-right-none",
                "cssStyleParent":       {"padding-left": "25px"}
            },
            {
                "id":                   "subDefectCodeDesc",
                "elementType":          "tippopupinput",
                "displayLabelID":       "",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "subLvlDefectCodeDesc",
                "ngChangeEvent":        params.changeFunc,
                "cssClass":             "col-sm-12 tip-pop-box-width-80 form-control",
                "cssStyleTipQaUiLabel": {width: 0},
                "cssClassParent":       "col-sm-7 form-inline tip-pop-up-parent-div padding-left-none",
            },
            {
                "id":                   "subCauseCode",
                "elementType":          "tippopupsearchableinput",
                "displayLabelID":       "CAUSE_CODE",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           params.isReadOnly,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "subLvlCauseCode",
                "ngChangeEvent":        params.changeFunc,
                "ngClickEvent":         () => params.openCauseCodeFindForm("subLvlCauseCode", "subLvlCauseCodeDesc"),
                "maxlength":            3,
                "iconPosition":         "tip-pop-up-icon-position-3",
                "cssClass":             "col-sm-7 tip-pop-box-width-55 form-inline form-control",
                "cssClassLabel":        "col-sm-5",
                "cssClassParent":       "col-sm-5 form-inline tip-pop-up-parent-div padding-right-none",
                "cssStyleParent":       {"padding-left": "25px"}
            },
            {
                "id":                   "subCauseCodeDesc",
                "elementType":          "tippopupinput",
                "displayLabelID":       "",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "subLvlCauseCodeDesc",
                "ngChangeEvent":        params.changeFunc,
                "cssClass":             "col-sm-12 tip-pop-box-width-80 form-control",
                "cssStyleTipQaUiLabel": {width: 0},
                "cssClassParent":       "col-sm-7 form-inline tip-pop-up-parent-div padding-left-none",
            }, 
            {
                "id":                   "subPartNumber",
                "elementType":          "tippopupsearchableinput",
                "displayLabelID":       "PART_NUMBER",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           params.isReadOnly,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "subLvlPartNumber",
                "ngChangeEvent":        params.changeFunc,
                "ngClickEvent":         () => params.openPartNumberFindForm("subLvlPartNumber"),
                "maxlength":            50,
                "iconPosition":         "tip-pop-up-icon-position-4",
                "cssClass":             "col-sm-6 tip-pop-box-width-60 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-7 tip-pop-up-parent-div padding-left-none",
            },   
            {
                "id":                   "subSerialNumber",
                "elementType":          "tippopupinput",
                "displayLabelID":       "SERIAL_NUMBER",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           params.isReadOnly,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "subLvlSerialNum",
                "ngChangeEvent":        params.changeFunc,
                // "ngClickEvent":         self.openLocationFindForm.bind(self),
                "maxlength":            40,
                "iconPosition":         "tip-pop-up-icon-position-4",
                "cssClass":             "col-sm-6 tip-pop-box-width-60 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-7 tip-pop-up-parent-div padding-left-none",
            },              
        ],
    }
}

function getComponentLevelFailureGroupBox (params: any): TipQaUiElement {
    return {
        "id":                   "ncComponentLevlFailureGroupBox",
        "elementType":          "tippopupgroupbox",
        "isVisible":            true,
        "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        "displayGrouBoxTitle":  "COMPONENT_LEVEL_FAILURE",
        "subElements": [
            {
                "id":                   "compDefectCode",
                "elementType":          "tippopupsearchableinput",
                "displayLabelID":       "DEFECT_CODE",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           params.isReadOnly,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "compLvlDefectCode",
                "ngChangeEvent":        params.changeFunc,
                "ngClickEvent":         () => params.openDefectCodeFindForm("compLvlDefectCode", "compLvlDefectCodeDesc"),
                "maxlength":            8,
                "iconPosition":         "tip-pop-up-icon-position-3",
                "cssClass":             "col-sm-7 tip-pop-box-width-55 form-inline form-control",
                "cssClassLabel":        "col-sm-5",
                "cssClassParent":       "col-sm-5 form-inline tip-pop-up-parent-div padding-right-none",
                "cssStyleParent":       {"padding-left": "25px"}
            },
            {
                "id":                   "compDefectCodeDesc",
                "elementType":          "tippopupinput",
                "displayLabelID":       "",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "compLvlDefectCodeDesc",
                "ngChangeEvent":        params.changeFunc,
                "cssClass":             "col-sm-12 tip-pop-box-width-80 form-control",
                "cssStyleTipQaUiLabel": {width: 0},
                "cssClassParent":       "col-sm-7 form-inline tip-pop-up-parent-div padding-left-none",
            },
            {
                "id":                   "refDesig",
                "elementType":          "tippopupinput",
                "displayLabelID":       "REFERENCE_DESIGNATOR",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           params.isReadOnly,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "compLvlRefDesignator",
                "ngChangeEvent":        params.changeFunc,
                "maxlength":            15,
                "cssClass":             "col-sm-7 tip-pop-box-width-60 form-inline form-control",
                "cssClassLabel":        "col-sm-6 tip-pop-box-width-38 padding-left-none",
                "cssClassParent":       "col-sm-6 form-inline tip-pop-up-parent-div padding-side-none",
            },
            {
                "id":                   "compDateCode",
                "elementType":          "tippopupinput",
                "displayLabelID":       "DATE_CODE",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "compLvlDateCode",
                "ngChangeEvent":        params.changeFunc,
                "maxlength":            20,
                "cssClass":             "col-sm-9 tip-pop-box-width-60 form-control",
                "cssClassLabel":        "col-sm-3 padding-left-none",
                "cssClassParent":       "col-sm-6 form-inline tip-pop-up-parent-div padding-left-none",
            }, 
            {
                "id":                   "compLvlPartNumber",
                "elementType":          "tippopupsearchableinput",
                "displayLabelID":       "PART_NUMBER",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           params.isReadOnly,
                "dataSource":           params.dataSource,
                "dataSourceName":       params.dataSourceName,
                "bindValue":            "compLvlPartNumber",
                "ngChangeEvent":        params.changeFunc,
                "ngClickEvent":         () => params.openPartNumberFindForm("compLvlPartNumber"),
                "maxlength":            50,
                "iconPosition":         "tip-pop-up-icon-position-4",
                "cssClass":             "col-sm-6 tip-pop-box-width-60 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-7 tip-pop-up-parent-div padding-left-none",
            },               
        ],
    }
}

function getFaultCorrectedGroupBox (params: any): TipQaUiElement {
    return {
        "id":                   "faultCorrected",
        "elementType":          "tippopupgroup",
        "isVisible":            true,                
        "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'margin-top': '2px'},
        "cssClassParent":       "col-sm-12 tip-pop-up-parent-div",
        "subElements":          [ 
                    {
                        "id":                   "compLvlFaultCorrected",
                        "elementType":          "tippopupradiogroup",
                        "displayLabelID":       "FAULT_CORRECTED",
                        "isVisible":            true,
                        "drawRedBorder":        params.isRequired,
                        "isReadOnly":           params.isReadOnly,
                        "isRequired":           params.isRequired,
                        "dataSource":           params.dataSource,
                        "dataSourceName":       params.dataSourceName,
                        "bindValue":            "compLvlFaultCorrected",
                        "ngChangeEvent":        params.changeFunc,
                        "cssClass":             "col-sm-4 padding-side-none",
                        "cssOptionsClass":      "col-sm-3 padding-side-none",
                        "cssClassLabel":        "col-sm-3",
                        "cssClassParent":       "col-sm-12 tip-pop-up-parent-div",
                        "radioGroupOptions":    [
                                                    {
                                                        "displayValue": 'UNKNOWN',
                                                        "displayKey":   'O',
                                                        "cssStyle":     {"width": "40%"}
                                                    },
                                                    {
                                                        "displayValue": 'YES',
                                                        "displayKey":   'Y',
                                                    },
                                                    {
                                                        "displayValue": 'NO',
                                                        "displayKey":   'N'
                                                    },
                                                ],
                    },
                ]
    }
}