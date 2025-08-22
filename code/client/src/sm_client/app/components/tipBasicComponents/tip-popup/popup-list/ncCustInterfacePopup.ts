
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular"
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncCustInterfacePopup: TipPopupUiElement = {
    "popupId":      TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP,
    "popupTitle":   "NC_CUSTOMER_INTERFACE_POPUP",
    "model":        "ncCustInterfacePopupList",
    "moduleType":   "NC",
    "auditTrail":   false,
    "elements":     [],

    prepareElements(self: TipPopupComponent) {
        let dataSource =  self.currentPopupData;
        let dataSourceName = "currentPopupData";
        this.elements = [
            {
                "id":                   "ncLetterAndLineNumber",
                "elementType":          "tippopupinput",
                "displayLabelID":       "LINE",
                "isVisible":            true,
                "drawRedBorder":        false,
                "isReadOnly":           true,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "ncLetterAndLineNumber",
                "ngChangeEvent":        self.dataModified.bind(self),
                "maxlength":            2,
                "cssClass":             "col-sm-6 tip-pop-up-box-1   form-control",
                "cssClassLabel":        "col-sm-3 no-padding",
                "cssClassParent":       "col-sm-2   form-inline"
            
            },
            {
                "id":                   "dateRevised",
                "elementType":          "tippopupdatetime",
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
                "cssClassParent":       "col-sm-4  form-inline",
            },
            {
                "id":                   "revisedBy",
                "elementType":          "tippopupinputwithicon",
                "displayLabelID":       "REVISED_BY",
                "isVisible":            true,
                "isReadOnly":           true,
                "isDrilldown":          true,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "whoModified",
                "maxlength":            8,
                "ngChangeEvent":        self.dataModified.bind(self),
                "drilldownClickEvent":  self.drilldown.bind(self),
                "cssClass":             "col-sm-7",
                "cssClassLabel":        "col-sm-5",
                "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline",
            },
            {
                "id":                   "ncLine2",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                                            {
                                                "id":                   "custIntReqAffected",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "CUSTOMER_INTERFACE_REQUIREMENTS_AFFECTED",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "custIntReqAffected",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'},
                                                "cssStyleParent":       {'padding-right': '0px'}
                                            
                                            },
                                            {
                                                "id":                   "fieldObservable",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "FIELD_OBSERVABLE",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "fieldObservable",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'}
                                            
                                            },
                                            {
                                                "id":                   "contractMaterial",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "CONTRACT_MATERIAL",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "contractMaterial",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'},
                                                "cssStyleParent":       {'padding-right': '0px'}
                                            
                                            },
                                            {
                                                "id":                   "fractureCritical",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "FRACTURE_DAMAGE_CRITICAL",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "fractureCritical",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'}
                                            
                                            },
                                            {
                                                "id":                   "windSweftSurfaceMaterial",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "WIND_SWEPT_SURFACE_CRITICAL",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "windSweftSurfaceMaterial",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'},
                                                "cssStyleParent":       {'padding-right': '0px'}
                                            
                                            },
                                        ],
                "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'padding-right':'50px', 'padding-left':'50px','margin-top': '2px', 'margin-left': '35px'},
                "cssClassParent":       "col-sm-11  form-inline"
            },
            {
                "id":                   "ncLine2",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                                            {
                                                "elementType":          "tippopuplabel",
                                                "label":                self.getVariMessage('CUSTOMER_INTERFACE_REQUIREMENTS'),
                                                "isVisible":            true,
                                                "cssClassLabel":        "col-sm-12",
                                                "cssClassParent":       "col-sm-12   form-inline",
                                                "cssStyleParent":       {'text-align':'center'},
                                            },
                                            {
                                                "elementType":          "tippopuplabel",
                                                "label":                self.getVariMessage('APPLIES_TO_FBM_PROGRAM_ONLY'),
                                                "isVisible":            true,
                                                "cssClassLabel":        "col-sm-12",
                                                "cssClassParent":       "col-sm-12   form-inline",
                                                "cssStyleParent":       {'text-align':'center'}
                                            },
                                            {
                                                "id":                   "coordination",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "COORDINATION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "coordination",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'},
                                                "cssStyleParent":       {'padding-right': '0px'}
                                            
                                            },
                                            {
                                                "id":                   "afunction",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "FUNCTION",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "afunction",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'}
                                            
                                            },
                                            {
                                                "id":                   "life",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "LIFE",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "life",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'},
                                                "cssStyleParent":       {'padding-right': '0px'}
                                            
                                            },
                                            {
                                                "id":                   "aftForwsafetyardFrame",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "SAFETY",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "safety",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'}
                                            
                                            },
                                            {
                                                "id":                   "interfac",
                                                "elementType":          "tippopupradiogroupbox",
                                                "displayRadioGroupTitle":  "INTERFACE",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "interfac",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "radioGroupOptions":    [
                                                                            {
                                                                                "displayValue": 'Yes',
                                                                                "displayKey": 'Yes'
                                                                            },
                                                                            {
                                                                                "displayValue": 'No',
                                                                                "displayKey": 'No'
                                                                            },
                                                                            {
                                                                                "displayValue": 'N/A',
                                                                                "displayKey": 'N/A'
                                                                            },
                                                                        ],
                                                "cssClassParent":       "col-sm-6   form-inline",
                                                "cssClass":             "col-sm-4   form-control",
                                                "cssStyle":             {'border': 'none', 'box-shadow':'none', 'margin': '4px', 'padding': '4px'},
                                                "cssStyleParent":       {'padding-right': '0px'}
                                            
                                            },
                                        ],
                "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'padding-right':'50px', 'padding-left':'50px','margin-top': '2px', 'margin-left': '35px'},
                "cssClassParent":       "col-sm-11  form-inline"
            },
            {
                "id":                   "ncLine2",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [ 

                                            {
                                                "id":                   "endCategory",
                                                "elementType":          "tippopupinputwithdropdown",
                                                "displayLabelID":       "END_CATEGORY",
                                                "isVisible":            true,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "dropdownselection":    "endCategoryList",
                                                "bindValue":            "endCategory",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "cssClass":             "col-sm-7",
                                                "cssClassLabel":        "col-sm-3 no-padding",
                                                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline no-padding",
                                            },
                                            {
                                                "id":                   "classCode",
                                                "elementType":          "tippopupinputwithdropdown",
                                                "displayLabelID":       "CLASS_CODE",
                                                "isVisible":            true,
                                                "isReadOnly":           self.screenIsViewOnly ,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "dropdownselection":    "classCodeList",
                                                "bindValue":            "classCode",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "cssClass":             "col-sm-7",
                                                "cssClassLabel":        "col-sm-3 no-padding",
                                                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline no-padding",
                                            },
                                            {
                                                "id":                   "defectClassCode",
                                                "elementType":          "tippopupinputwithdropdown",
                                                "displayLabelID":       "DEFECT_CLASSIFICATION_CODE",
                                                "isVisible":            true,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "dropdownselection":    "defectClassCodeList",
                                                "bindValue":            "defectClassCode",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "cssClass":             "col-sm-7",
                                                "cssClassLabel":        "col-sm-3 no-padding",
                                                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div no-padding form-inline",
                                            },
                                            {
                                                "id":                   "frequency",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "FREQUENCY",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "frequency",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            4,
                                                "cssClass":             "col-sm-9   form-control",
                                                "cssClassLabel":        "col-sm-3  no-padding",
                                                "cssStyleLabel":        {'text-align':'right'},
                                                "cssStyle":             {'width':'16.5%', 'margin-left':'16px'},
                                                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline no-padding",
                                            },
                                            {
                                                "id":                   "fmeaCil",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "FMEA_CIL_CODE",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "fmeaCil",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-9   form-control",
                                                "cssClassLabel":        "col-sm-3  no-padding",
                                                "cssStyleLabel":        {'text-align':'right'},
                                                "cssStyle":             {'width':'73%', 'margin-left':'16px'},
                                                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline no-padding",
                                            },
                                            {
                                                "id":                   "field1",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "FIELD_1",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "field1",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-9   form-control",
                                                "cssClassLabel":        "col-sm-3  no-padding",
                                                "cssStyleLabel":        {'text-align':'right'},
                                                "cssStyle":             {'width':'73%', 'margin-left':'16px'},
                                                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline no-padding",
                                            },
                                            {
                                                "id":                   "field2",
                                                "elementType":          "tippopupinput",
                                                "displayLabelID":       "FIELD_2",
                                                "isVisible":            true,
                                                "drawRedBorder":        false,
                                                "isReadOnly":           self.screenIsViewOnly,
                                                "dataSource":           self.currentPopupData,
                                                "dataSourceName":       "currentPopupData",
                                                "bindValue":            "field2",
                                                "ngChangeEvent":        self.dataModified.bind(self),
                                                "maxlength":            40,
                                                "cssClass":             "col-sm-9    form-control",
                                                "cssClassLabel":        "col-sm-3  no-padding",
                                                "cssStyleLabel":        {'text-align':'right'},
                                                "cssStyle":             {'width':'73%', 'margin-left':'16px'},
                                                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline no-padding",
                                            }
                                        ],
                
                "cssStyleParent":       {'border': '2px solid rgb(229, 229, 229)', 'padding-top': '25px', 'padding-bottom': '25px', 'padding-right':'3px', 'margin-left':'35px','margin-top': '2px'},
                "cssClassParent":       "col-sm-11  form-inline"  
            },
            {
                "elementType":          "tippopuplabel",
                "label":                self.getVariMessage('PLEASE_COMPLETE_REQUIRED_FIELDS_PER_CONTRACT'),                
                "isVisible":            true,
                "cssClassLabel":        "col-sm-12",
                "cssClassParent":       "col-sm-12   form-inline",
                "cssStyleParent":       {'text-align':'center'},
                "cssStyle":             {}
            },                        

        ]
    },
}