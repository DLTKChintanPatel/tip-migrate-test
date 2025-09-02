import { TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular"
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncPredispPopup4: TipPopupUiElement = {
    "popupId": TIP_POPUP_IDS.NC_PREDISP_POPUP_4,
    "popupTitle": "NC_PREDISP_POPUP_4",
    "model": "ncPopupList",
    "moduleType": "NC",
    "auditTrail": false,
    "elements":     [],
    
    prepareElements(self: TipPopupComponent) {
        this.elements = [
            {
                "id":                   "ncPredispPopup4Line",
                "elementType":          "tippopupinput",
                "displayLabelID":       "LINE",
                "isVisible":            true,
                "isReadOnly":           true,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "ncLetter",
                "maxlength":            2,
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-11 tip-pop-up-box-1 form-control",
                "cssClassLabel":        "col-sm-1",
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div"
            },
            {
                "id":                   "ncPredispPopup4Serial",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "SERIAL_NUMBER",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "ngChangeEvent":        self.dataModified.bind(self),
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "serialNmbr",
                "cssClass":             "col-sm-1",
                "cssClassLabel":        "col-sm-6 width-percentage-55",
                "cssClassParent":       "col-sm-5 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncPredispPopup4DateCode",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "DATE_CODE_OR_TRACKING_NUMBER",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "unitNmbr",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-1",
                "cssClassLabel":        "col-sm-6",
                "cssClassParent":       "col-sm-7 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncPredispPopup4IsNcrPriorInwardRI",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "IS_NCR_PRIOR_TO_DSC_GOODS_INWARD_RI",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "ngChangeEvent":        self.dataModified.bind(self),
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "costPlus",
                "cssClass":             "col-sm-1",
                "cssStyle":             {'width': '4%'},
                "cssClassLabel":        "col-sm-7",
                "cssStyleLabel":        {'width': '72%'},
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline"
            },
            {
                "id":                   "ncPredispPopup4WorkCenter",
                "elementType":          "tippopupinput",
                "displayLabelID":       "WORK_CENTER",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "workCenter",
                "maxlength":            30,
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-6 tip-pop-up-box-1 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-8 tip-pop-up-parent-div"
            },
            {
                "id":                   "ncPredispPopup4RefDoc",
                "elementType":          "tippopupinput",
                "displayLabelID":       "REFERENCE_DOCUMENT",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "refDoc",
                "ngChangeEvent":        self.dataModified.bind(self),
                "maxlength":            12,
                "cssClass":             "col-sm-5 tip-pop-up-box-3 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-8 tip-pop-up-parent-div"
            },
            {
                "id":                   "ncPredispPopup4Preproduction",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "PREPRODUCTION",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "ngChangeEvent":        self.dataModified.bind(self),
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "expire",
                "cssClass":             "col-sm-1",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-8 tip-pop-up-parent-div"
            },
            {
                "id":                   "ncPredispPopup4InspCmplt",
                "elementType":          "tippopupcheckbox",
                "displayLabelID":       "INSP_COMPLETE",
                "isVisible":            true,
                "isReadOnly":           self.screenIsViewOnly,
                "ngChangeEvent":        self.dataModified.bind(self),
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "inspComp",
                "cssClass":             "col-sm-1",
                "cssClassLabel":        "col-sm-6",
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline"
            }
        ]
    }
}