import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncDisPopup3: TipPopupUiElement = {
    "popupId": 21,
    "popupTitle": "NC_DIS_POPUP_3",
    "model": "ncDisPopupList",
    "moduleType": "NC",
    "auditTrail": false,
    "elements": [],

    prepareElements(self: TipPopupComponent) {
        this.elements = [
            {
                "id":                   "ncWd3NcDispLine",
                "elementType":          "tippopupinput",
                "displayLabelID":       "LINE",
                "isVisible":            true,
                "isReadOnly":           true,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "letterAndLine",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-1 tip-pop-up-box-1 form-control",
                "cssClassLabel":        "col-sm-1",
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncWd3SpecNumber",
                "elementType":          "tippopupinput",
                "displayLabelID":       "SPEC_NUMBER",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "specNumber",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-1 tip-pop-up-box-2 form-control",
                "cssClassLabel":        "col-sm-5",
                "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
                "maxlength":            16
            },
            {
                "id":                   "ncWd3ParaNumber",
                "elementType":          "tippopupinput",
                "displayLabelID":       "PARA_NUMBER",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "paraNumber",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-1 tip-pop-up-box-2 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
                "maxlength":            11
            },
            {
                "id":                   "ncWd3WoReq",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "W_O_REQUIRED",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "woreq",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-1",
                "cssClassLabel":        "col-sm-8",
                "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncWd3WoNumber",
                "elementType":          "tippopupinput",
                "displayLabelID":       "W_O_NUMBER",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "wonumber",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-1 tip-pop-up-box-3 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
                "cssStyleParent":       {'margin-left': '16.5%'},
                "maxlength":            20
            },
            {
                "id":                   "ncWd3CoqGroupBox",
                "elementType":          "tippopupgroupbox",
                "isVisible":            true,
                "cssClassParent":       "col-sm-9 tip-pop-up-parent-div form-inline col-xs-offset-1",
                "displayGrouBoxTitle":  "C_O_Q",
                "subElements": [
                    {
                        "id":                   "ncWd3Code",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "CODE",
                        "isVisible":            true,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "code",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-1 tip-pop-up-box-1 form-control",
                        "cssClassLabel":        "col-sm-4",
                        "cssClassParent":       "col-sm-4",
                        "maxlength":            2
                    },
                    {
                        "id":                   "ncWd3Hours",
                        "elementType":          "tippopupnumber",
                        "displayLabelID":       "HOURS",
                        "isVisible":            true,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "hours",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-1 tip-pop-up-box-1 form-control",
                        "cssClassLabel":        "col-sm-4",
                        "cssClassParent":       "col-sm-4",
                        "integerLen":           8,
                        "floatLen":             2
                    },
                    {
                        "id":                   "ncWd3Cost",
                        "elementType":          "tippopupnumber",
                        "displayLabelID":       "COST",
                        "isVisible":            true,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "cost",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-1 tip-pop-up-box-1 form-control",
                        "cssClassLabel":        "col-sm-4",
                        "cssClassParent":       "col-sm-4",
                        "integerLen":           11,
                        "floatLen":             4
                    }]
            }];
    }
}