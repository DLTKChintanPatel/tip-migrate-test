import { TIP_POPUP_IDS } from "../../../common/enums-angular"
import { TipGridColumn } from "../../grid/grid.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncPredispPopup13: TipPopupUiElement = {
    "popupId": TIP_POPUP_IDS.NC_PREDISP_POPUP_13,
    "popupTitle": "NC_PREDISP_POPUP_13",
    "popupAuditTitle":  "NC_PREDISP_POPUP_13_HISTORY",
    "model": "ncPdPopup13List",
    "moduleType": "NC",
    "auditTrail": true,
    "elements":     [],

    prepareElements(self: TipPopupComponent, fromAuditTrail: boolean = false) {
        let dataSource = fromAuditTrail ? self.currentPopupHistData : self.currentPopupData;
        let dataSourceName = fromAuditTrail ? "currentPopupHistData" : "currentPopupData";
        this.elements = [
            {
                "id":                   "ncLine",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                    {
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-6 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-3 no-padding",
                        "cssClassParent":       "col-sm-2   form-inline"
                    
                    },
                ],
                 "cssClassParent":       "col-sm-12  form-inline"
            },
            {
                "id":                   "ncCodeOfQualityAnalysis",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "COMPARTMENTS",
                "isVisible":            true,
                "subElements":          [
                    {
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-6 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-3 no-padding",
                        "cssClassParent":       "col-sm-4   form-inline"
                    
                    },
                    {
                        "id":                   "ncPdPopup1Date",
                        "elementType":          "tippopupdate",
                        "displayLabelID":       "DATE",
                        "isVisible":            true,
                        "isReadOnly": self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "buyersDate",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        
                        "cssClass":             "col-sm-6 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-3 no-padding",
                        "cssClassParent":       "col-sm-4   form-inline"
                    },
                    {
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        
                        "cssClass":             "col-sm-6 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-3 no-padding",
                        "cssClassParent":       "col-sm-4   form-inline"
                    
                    },

                ]
            },
            {
                "id":                   "ncLine",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                    {
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openLocationFindForm.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openLocationFindForm.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },  
                    {
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },{
                        "id":                   "ncLine",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LINE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            2,
                        "cssClass":             "col-sm-8 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline"
                    
                    },            
                ],
                 "cssClassParent":       "col-sm-12  form-inline"
            },
        ];
    },

    getAuditGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
                "id":           "revision",
                "alignment":    "center",
                "dataField":    "revision",
                "caption":      lang['REVISION'],
                "allowEditing": false
            },
            {
                "id":           "methodCode",
                "alignment":    "center",
                "dataField":    "methodCode",
                "caption":      lang['METHOD_CODE'],
                "allowEditing": false
            },
            {
                "id":           "resultCode",
                "alignment":    "center",
                "dataField":    "resultCode",
                "caption":      lang['RESULT_CODE'],
                "allowEditing": false
            },
            {
                "id":           "conclusionCode",
                "alignment":    "center",
                "dataField":    "conclusionCode",
                "caption":      lang['CONCLUSION_CODE'],
                "allowEditing": false
            },
            {
                "id":           "remedialActionCode",
                "alignment":    "center",
                "dataField":    "remedialActionCode",
                "caption":      lang['REMEDIAL_ACTION_CODE'],
                "allowEditing": false
            },
            {
                "id":           "dateRevised",
                "alignment":    "center",
                "dataField":    "dateModified",
                "dataType":     "date",
                "format":       "MM/dd/yyyy hh:mm:ss a",
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false
            },
            {
                "id":           "revisedBy",
                "alignment":    "center",
                "dataField":    "whoModified",
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            }
        ];
        return columns;
    }
}