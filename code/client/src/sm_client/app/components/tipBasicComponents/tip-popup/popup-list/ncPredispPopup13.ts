import { TIP_POPUP_IDS } from "../../../common/enums-angular"
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncPredispPopup13: TipPopupUiElement = {
    "popupId": TIP_POPUP_IDS.NC_PREDISP_POPUP_13,
    "popupTitle": "NC_PREDISP_POPUP_7",
    "model": "ncPdPopup13List",
    "moduleType": "NC",
    "auditTrail": false,
    "elements":     [],

    prepareElements(self: TipPopupComponent) {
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
                        "cssClassParent":       "col-sm-2   form-inline"
                    
                    },
                ]
            }
        ];
    }
}