import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncDispopup4: TipPopupUiElement = {
    "popupId": 22,
    "popupTitle": "NC_DISPOSITION_POPUP_4",
    "model": "ncDisPopupList",
    "moduleType": "NC",
    "auditTrail": false,
    "elements": [],

    prepareElements(self: TipPopupComponent) {
        this.elements = [
            {
                "id":                   "ncLine",
                "elementType":          "tippopupinput",
                "displayLabelID":       "LINE",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "letterAndLine",
                "ngChangeEvent":        self.dataModified.bind(self),
                "maxlength":            10,
                "cssClass":             "col-sm-8 tip-pop-up-box-1  form-control",
                "cssClassLabel":        "col-sm-1",
                "cssClassParent":       "col-sm-9  form-inline",
                "cssStyleParent":       { 'margin-bottom': '50px' }
            },
            {
                "id":                   "custWaiverReq",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "CUSTOMER_WAIVER_REQUIRED",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "ngChangeEvent":        self.dataModified.bind(self),
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "desChgReq",
                "cssClassLabel":        "col-sm-10",
                "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline margin-top-100"
            },
            {
                "id":                   "majorMinor",
                "elementType":          "tippopupdropdown",
                "displayLabelID":       "MAJOR_MINOR",
                "isVisible":            true,
                "dropdownselection":    ["Major", "Minor"],
                "isReadOnly":           self.screenIsViewOnly,
                "isRequired":           false,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "drawRedBackGround":    true,
                "bindValue":            "majorMinor",
                "isDrilldown":          true,
                "ngChangeEvent":        self.dataModified.bind(self),
                "maxlength":            7,
                "cssClass":             "col-sm-6 tip-pop-up-box-2 form-control",
                "cssClassLabel":        "col-sm-5",
                "cssClassParent":       "col-sm-8 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncWoReq",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "WORK_ORDER_REQUIRED",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "ngChangeEvent":        self.dataModified.bind(self),
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "woreq",
                "cssClassLabel":        "col-sm-10",
                "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncWoNum",
                "elementType":          "tippopupinput",
                "displayLabelID":       "WO_NUM",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "wonumber",
                "ngChangeEvent":        self.dataModified.bind(self),
                "maxlength":            20,
                "cssClass":             "col-sm-7 tip-pop-up-box-3 form-control",
                "cssClassLabel":        "col-sm-5",
                "cssClassParent":       "col-sm-8 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncPurchaseReq",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "PURCHASE_ORDER_REQUIRED",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "ngChangeEvent":        self.dataModified.bind(self),
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "sketchReq",
                "cssClassLabel":        "col-sm-10",
                "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncPoNum",
                "elementType":          "tippopupinput",
                "displayLabelID":       "PO_NUMBER",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "specNumber",
                "ngChangeEvent":        self.dataModified.bind(self),
                "maxlength":            16,
                "cssClass":             "col-sm-7 tip-pop-up-box-2 form-control",
                "cssClassLabel":        "col-sm-5",
                "cssClassParent":       "col-sm-8 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncRfactor",
                "elementType":          "tippopupinput",
                "displayLabelID":       "R_FACTOR",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "rfactor",
                "ngChangeEvent":        self.dataModified.bind(self),
                "maxlength":            3,
                "cssClass":             "col-sm-6 tip-pop-up-box-1  form-control",
                "cssClassLabel":        "col-sm-6",
                "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
                "cssStyleParent":       { 'margin-left': '46px' }
            },
            {
                "id":                   "ncCodeOfQualityAnalysis",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "COST_OF_QUALITY_ANALYSIS",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "ngChangeEvent":        self.dataModified.bind(self),
                "subElements":          getSubElementForNcDisPopup4(self),
                "cssClassParent":       "col-sm-8 form-inline",
                "cssStyleParent":       { 'margin-left': '100px' }
            }
        ]
    }
}

function getSubElementForNcDisPopup4(self: TipPopupComponent) {
    const subElements : TipQaUiElement[] = [
        {
            "id":                   "code",
            "elementType":          "tippopupinput",
            "displayLabelID":       "CODE",
            "isVisible":            true,
            "drawRedBorder":        false,
            "isReadOnly":           self.screenIsViewOnly,
            "dataSource":           self.currentPopupData,
            "dataSourceName":       "currentPopupData",
            "bindValue":            "code",
            "ngChangeEvent":        self.dataModified.bind(self),
            "maxlength":            2,
            "cssClass":             "col-sm-6 tip-pop-up-box-1  form-control",
            "cssClassLabel":        "col-sm-6",
            "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline"
        },
        {
            "id":                   "hours",
            "elementType":          "tippopupnumber",
            "displayLabelID":       "HOURS",
            "isVisible":            true,
            "drawRedBorder":        false,
            "isReadOnly":           self.screenIsViewOnly,
            "dataSource":           self.currentPopupData,
            "dataSourceName":       "currentPopupData",
            "bindValue":            "hours",
            "ngChangeEvent":        self.dataModified.bind(self),
            "integerLen":           8,
            "floatLen":             2,
            "cssClass":             "col-sm-6 tip-pop-up-box-1  form-control",
            "cssClassLabel":        "col-sm-6",
            "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline"
        },
        {
            "id":                   "cost",
            "elementType":          "tippopupnumber",
            "displayLabelID":       "COST",
            "isVisible":            true,
            "drawRedBorder":        false,
            "isReadOnly":           self.screenIsViewOnly,
            "dataSource":           self.currentPopupData,
            "dataSourceName":       "currentPopupData",
            "bindValue":            "cost",
            "ngChangeEvent":        self.dataModified.bind(self),
            "integerLen":           11,
            "floatLen":             4,
            "cssClass":             "col-sm-6 tip-pop-up-box-1  form-control",
            "cssClassLabel":        "col-sm-6",
            "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline"
        }
    ];
    return subElements;
}