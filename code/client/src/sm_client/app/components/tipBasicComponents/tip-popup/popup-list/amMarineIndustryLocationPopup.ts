
import { TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular"
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const amMarineIndustryLocationPopup: TipPopupUiElement = {
    "popupId":      TIP_POPUP_IDS.AM_MARINE_LOCATION_POPUP,
    "popupTitle":   "AM_MARINE_LOCATION_POPUP_TITLE",
    "model":        "amMarineLocationPopupList",
    "moduleType":   "AM",
    "auditTrail":   false,
    "elements":     [],

    prepareElements(self: TipPopupComponent) {
        this.elements = [
            {
                "id":                   "sequence",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                                            {
                                                "id":                   "sequence",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "SEQUENCE_NUMBER",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           true,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "amsn",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            2,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                                                "cssClassLabel":        "col-sm-5 no-padding",
                                                "cssClassParent":       "col-sm-3   form-inline"
                                            
                                            },
                                            {
                                                "id":                   "caCaMfgPurchDate",
                                                "elementType":          "tippopupdate",
                                                "displayLabelID":       "DATE_REVISED",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           true,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "dateModified",
                                                "max":                  "9999-12-31",
                                                "min":                  "1900-01-01",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "cssClass":             "col-sm-6   form-control",
                                                "cssClassLabel":        "col-sm-4 no-padding",
                                                "cssClassParent":       "col-sm-3  form-inline",
                                            },
                                            {
                                                "id":                   "caMarineReversedBy",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "REVISED_BY",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           true,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "whoModified",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            8,
                                                "cssClass":             "col-sm-8 tip-pop-up-box-2   form-control",
                                                "cssClassLabel":        "col-sm-3 no-padding",
                                                "cssClassParent":       "col-sm-4  form-inline"
                                            },
                                        ],
                "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding': '10px', 'margin-top': '2px'},
                "cssClassParent":       "col-sm-12  form-inline"
            },
            {
                "id":                   "caLine2",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                                            {
                                                "id":                   "caMarineLocationDim",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "DIMENSION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "frameDimension",
                                                "ngModelChange":        self.dataModified.bind(self),
                                                "maxlength":            30,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3   form-control",
                                                "cssClassLabel":        "col-sm-2  no-padding",
                                                "cssClassParent":       "col-sm-4    form-inline"
                                            },
                                            {
                                                "id":                   "caAftForwardFrame",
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
                                                "cssClassParent":       "col-sm-3   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'}
                                            
                                            },
                                            {
                                                "id":                   "caFrame",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "FRAME",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "frameNumber",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            20,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3   form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding",
                                                "cssClassParent":       "col-sm-4    form-inline",
                                                "cssStyleLabel":        {'padding-left':'15px', 'text-align':'right', 'margin-right':'10px'}
                                            },
                                        ],
                "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'margin-top': '2px'},
                "cssClassParent":       "col-sm-12  form-inline"
            },
            {
                "id":                   "caLine3",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [ 
                                            {
                                                "id":                   "caMarineLongi",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "LONGITUDINAL_AS_L",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "longitudinal",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            20,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3    form-control",
                                                "cssClassLabel":        "col-sm-3  no-padding",
                                                "cssClassParent":       "col-sm-4  no-padding form-inline"
                                            },
                                            {
                                                "id":                   "caMarineDim",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "DIMENSION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "longitudinalDimension",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            30,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3  form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding",
                                                "cssClassParent":       "col-sm-4  no-padding form-inline"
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
                                                "cssClassParent":       "col-sm-4  no-padding form-inline",
                                                "cssClass":             "col-sm-4  form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '5px', 'padding': '5px'}
                                            
                                            },
                                        ],
                "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'margin-top': '2px'},
                "cssClassParent":       "col-sm-12  form-inline "
            },
            {
                "id":                   "caLine4",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                                            {
                                                "id":                   "caMarineDim",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "DIMENSION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "deckDimension",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            30,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3   form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding ",
                                                "cssClassParent":       "col-sm-4    form-inline"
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
                                                "cssClassParent":       "col-sm-3   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'}
                                            
                                            },
                                            {
                                                "id":                   "caDeckLevel",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "DECK_LEVEL",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "deckLevel",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            20,
                                                "cssClass":             "col-sm-6 tip-pop-up-box-3   form-control",
                                                "cssClassLabel":        "col-sm-2 no-padding",
                                                "cssClassParent":       "col-sm-4    form-inline",
                                                "cssStyleLabel":        {'padding-left':'15px'}
                                            },
                                        ],
                "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'margin-top': '1px'},
                "cssClassParent":       "col-sm-12  form-inline "
            },
            {
                "id":                   "caCodeOfQualityAnalysis",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "COMPARTMENTS",
                "isVisible":            true,
                "subElements":           [
                                            {
                                                "id":                   "caMarineCompartment1",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment1",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4    form-control",
                                                "cssClassLabel":        "col-sm-2  no-padding",
                                                "cssClassParent":       "col-sm-5 no-padding form-inline",
                                                "cssStyleParent":       {'padding-right': '0px','margin-left':'90px'}
                                            },
                                            {
                                                "id":                   "caMarineCompartment2",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment4",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4    form-control",
                                                "cssClassLabel":        "col-sm-2  no-padding",
                                                "cssClassParent":       "col-sm-5 no-padding   form-inline",
                                            },
                                            {
                                                "id":                   "caMarineCompartment3",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment2",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4    form-control",
                                                "cssClassLabel":        "col-sm-2  no-padding",
                                                "cssClassParent":       "col-sm-5 no-padding form-inline",
                                                "cssStyleParent":       {'padding-right': '0px','margin-left':'90px'}
                                            },
                                            {
                                                "id":                   "caMarineCompartment4",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment5",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4    form-control",
                                                "cssClassLabel":        "col-sm-2  no-padding",
                                                "cssClassParent":       "col-sm-5 no-padding   form-inline",
                                            },
                                            {
                                                "id":                   "caMarineCompartment5",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment3",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4    form-control",
                                                "cssClassLabel":        "col-sm-2  no-padding",
                                                "cssClassParent":       "col-sm-5 no-padding form-inline",
                                                "cssStyleParent":       {'padding-right': '0px','margin-left':'90px'}
                                            },
                                            {
                                                "id":                   "caMarineCompartment6",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "COMPARTMENT",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "compartment6",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-7 tip-pop-up-box-4    form-control",
                                                "cssClassLabel":        "col-sm-2  no-padding",
                                                "cssClassParent":       "col-sm-5 no-padding   form-inline",
                                            },
                                        ],
                "cssClassParent":       "col-sm-12 no-padding form-inline",
            },
            {
                "id":                   "caCodeOfQualityAnalysis",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "LOCATION_COMMENTS",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           self.screenIsViewOnly,
                "dataSource":           self.currentPopupData,
                "ngChangeEvent":        self.dataModified.bind(self),
                "subElements":          [
                    {
                        "id":                   "caMarineCommentsText",
                        "elementType":          "tippopuptextarea",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "commentsText",
                        "ngChangeEvent":        self.textAreaFieldEdited.bind(self, "isCommentsRevised"),
                        "height":               "250px",
                        "maxlength":            10,
                        "cssClass":             "col-sm-12  no-padding form-inline",
                        "cssStyle":             {'width':'99.2%','height':'250px','overflow-y': 'auto'}
                    }
                ],
                "cssClassParent":       "col-sm-12 no-padding form-inline"
            },
            
        ]
    },
}