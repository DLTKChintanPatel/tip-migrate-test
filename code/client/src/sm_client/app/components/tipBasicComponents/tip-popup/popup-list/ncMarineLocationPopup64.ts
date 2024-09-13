import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { TIP_POPUP_IDS } from "../../../common/enums-angular"
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

export const ncMarineLocationPopup64: TipPopupUiElement = {
    "popupId":      TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64,
    "popupTitle":   "NC_MARINE_LOCATION_POPUP_64",
    "model":        "ncMarineLocationPopupList",
    "moduleType":   "NC",
    "auditTrail":   false,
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
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-1 no-padding  form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding ",
                                                "cssClassParent":       "col-sm-2 no-padding  form-inline"
                                            
                                            },
                                            {
                                                "id":                   "ncCaMfgPurchDate",
                                                "elementType":          "tippopupdate",
                                                "displayLabelID":       "DATE_REVISED",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "dateModified",
                                                "max":                  "9999-12-31",
                                                "min":                  "1900-01-01",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "cssClass":             "col-sm-6 no-padding  form-control",
                                                "cssClassLabel":        "col-sm-4 no-padding",
                                                "cssClassParent":       "col-sm-3 no-padding form-inline",
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "REVISED_BY",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           true,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "whoModified",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-8 tip-pop-up-box-2  no-padding form-control",
                                                "cssClassLabel":        "col-sm-3 no-padding",
                                                "cssClassParent":       "col-sm-4 no-padding form-inline"
                                            },
                                        ],
                "cssStyleParent":       {'border-bottom': '2px solid rgb(229, 229, 229)', 'padding': '10px', 'margin-top': '2px'},
                "cssClassParent":       "col-sm-12  form-inline"
            },
            {
                "id":                   "ncLine2",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "DIMENSION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "frameDimension",
                                                "ngModelChange":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3 no-padding  form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding ",
                                                "cssClassParent":       "col-sm-4  no-padding  form-inline"
                                            },
                                            {
                                                "id":                   "aftForwardFrame",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "FORWARD_OR_AFT_LOCATION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "aftForwardFrame",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Aft',
                                                                                "displayKey": 'A'
                                                                            },
                                                                            {
                                                                                "displayValue": '@',
                                                                                "displayKey": '@'
                                                                            },
                                                                            {
                                                                                "displayValue": 'Fwd',
                                                                                "displayKey": 'F'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-3 no-padding  form-inline",
                                                "cssClass":             "col-sm-4 no-padding  form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'}
                                            
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "FRAME",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "frameNumber",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3 no-padding  form-control",
                                                "cssClassLabel":        "col-sm-2",
                                                "cssClassParent":       "col-sm-4  no-padding  form-inline",
                                                "cssStyleLabel":        {'padding-left':'15px'}
                                            },
                                        ],
                "cssStyleParent":       {'border-top': '2px solid rgb(229, 229, 229)','border-bottom': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'margin-top': '2px'},
                "cssClassParent":       "col-sm-12  form-inline"
            },
            {
                "id":                   "ncLine2",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [ 
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "LONGITUDINAL_AS_L",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "longitudinal",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3 no-padding   form-control",
                                                "cssClassLabel":        "col-sm-3 no-padding ",
                                                "cssClassParent":       "col-sm-4 no-padding form-inline"
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "DIMENSION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "longitudinalDimension",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3 no-padding form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding",
                                                "cssClassParent":       "col-sm-4 no-padding form-inline"
                                            },
                                            {
                                                "id":                   "portCentStarbFrame",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "PORT_OR_STANDARD_ORCENTERLINE_LOCATION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "bindValue":            "portCentStarbFrame",
                                                "dataSourceName":       "currentPopupData",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'PORT',
                                                                                "displayKey": 'P'
                                                                            },
                                                                            {
                                                                                "displayValue": 'CL',
                                                                                "displayKey": 'C'
                                                                            },
                                                                            {
                                                                                "displayValue": 'STBD',
                                                                                "displayKey": 'S'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-3 no-padding form-inline",
                                                "cssClass":             "col-sm-4 no-padding form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '5px', 'padding': '5px'}
                                            
                                            },
                                        ],
                "cssStyleParent":       {'border-top': '2px solid rgb(229, 229, 229)','border-bottom': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'margin-top': '2px'},
                "cssClassParent":       "col-sm-12  form-inline"
            },
            {
                "id":                   "ncLine2",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "DIMENSION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "deckDimension",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3 no-padding  form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding ",
                                                "cssClassParent":       "col-sm-4  no-padding  form-inline"
                                            },
                                            {
                                                "id":                   "aboveBelowDeckLevel",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "ABOVE_OR_BELOW_DECK_LEVEL",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "bindValue":            "aboveBelowDeckLevel",
                                                "dataSourceName":       "currentPopupData",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue":'Above',
                                                                                "displayKey": 'A'
                                                                            },
                                                                            {
                                                                                "displayValue": 'Below',
                                                                                "displayKey": 'B'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-3 no-padding  form-inline",
                                                "cssClass":             "col-sm-4 no-padding  form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'}
                                            
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "DECK_LEVEL",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "deckLevel",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3 no-padding  form-control",
                                                "cssClassLabel":        "col-sm-2",
                                                "cssClassParent":       "col-sm-4  no-padding  form-inline",
                                                "cssStyleLabel":        {'padding-left':'15px'}
                                            },
                                        ],
                "cssStyleParent":       {'border-top': '2px solid rgb(229, 229, 229)','border-bottom': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'margin-top': '1px'},
                "cssClassParent":       "col-sm-12  form-inline"
            },
            {
                "id":                   "ncCodeOfQualityAnalysis",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "COMPARTMENTS",
                "isVisible":            true,
                "subElements":           [
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment1",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4 no-padding   form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding ",
                                                "cssClassParent":       "col-sm-6  no-padding  form-inline",
                                                "cssStyleParent":       {'padding-left': '50px'}
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment4",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4 no-padding   form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding ",
                                                "cssClassParent":       "col-sm-6  no-padding form-inline",
                                                "cssStyleParent":       {'padding-left': '50px'}
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment2",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4  no-padding  form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding ",
                                                "cssClassParent":       "col-sm-6  no-padding form-inline",
                                                "cssStyleParent":       {'padding-left': '50px'}
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment5",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4 no-padding   form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding",
                                                "cssClassParent":       "col-sm-6 no-padding   form-inline",
                                                "cssStyleParent":       {'padding-left': '50px'}
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment3",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4 no-padding form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding",
                                                "cssClassParent":       "col-sm-6 no-padding form-inline",
                                                "cssStyleParent":       {'padding-left': '50px'}
                                            },
                                            {
                                                "id":                   "ncLine",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment6",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            10,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4 no-padding  form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding ",
                                                "cssClassParent":       "col-sm-6  no-padding  form-inline",
                                                "cssStyleParent":       {'padding-left': '50px'}
                                            },
                                        ],
                "cssClassParent":       "col-sm-12 form-inline",
            },
            {
                "id":                   "ncCodeOfQualityAnalysis",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "LOCATION_COMMENTS",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "ngChangeEvent":        self.dataModified.bind(self),
                "subElements":          [
                    {
                        "id":                   "ncLine",
                        "elementType":          "tippopuptextareaForText",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "letterAndLine",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            10,
                        "cssClass":             "col-sm-12 no-padding form-inline",
                        "cssStyle":             {'width':'99.2%','height':'250px','overflow-y': 'auto'}
                    }
                ],
                "cssClassParent":       "col-sm-12 form-inline"
            },
            
        ]
    },
}