import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncWorkCenterPopup: TipPopupUiElement = {
    "popupId":      70,
    "popupTitle":   "NC_WORK_CENTER_POPUP",
    "model":        "ncWorkCenterPopupList",
    "moduleType":   "NC",
    "auditTrail":   false,
    "elements":     [],

    prepareElements(self: TipPopupComponent) {
        this.elements = [
            {
                "id":                   "ncWorkCenterGroupBox1",
                "elementType":          "tippopupgroupbox",
                "isVisible":            true,
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline mt-1",
                "cssStyleFieldset":     "padding-top-1",
                "subElements":          [ 
                    {
                        "id":                   "ncWorkCenterLetter",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LETTER",
                        "isVisible":            true,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "ncLetter",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        // "helpdoc_key":       "",
                        "cssClass":             "col-sm-6 tip-pop-up-box-1 form-control",
                        "cssClassLabel":        "col-sm-6 text-nowrap",
                        "cssClassParent":       "col-sm-3 form-inline",
                        "cssStyleParent":       {'margin-left': '-60px'},
                        "cssStyleLabel":        {'margin-top': '5px'}
                    },
                    {
                        "id":                   "ncWorkCenterLetterResp",
                        "elementType":          "tippopupsearchableinput",
                        "displayLabelID":       "WORK_CENTER_RESPONSIBLE",
                        "isVisible":            true,
                        "isRequired":           self.isRequired,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "workCenterResp",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openWorkCenterFindForm.bind(self),
                        "maxlength":            30,
                        // "helpdoc_key":       "",
                        "cssClass":             "col-sm-9 form-control",
                        "cssClassLabel":        "col-sm-3 text-nowrap",
                        "cssClassParent":       "col-sm-9 tip-pop-up-parent-div form-inline",
                        "cssStyleParent":       {'margin-left': '-35px', 'width': '779px', 'padding-right': '0'},
                        "cssStyleLabel":        {'margin-top': '5px'},
                        "cssStyle":             {'margin-left': '10px', 'width': '499px'},
                        "iconPosition":         "tip-pop-up-icon-position-2"
                    }
                ]
            },
            {
                "id":                   "ncWorkCenterGroupBox2",
                "elementType":          "tippopupgroupbox",
                "isVisible":            true,
                "cssClassParent":       "col-sm-7 tip-pop-up-parent-div form-inline",
                "cssStyleParent":       {'margin-left': '202px'},
                "subElements":          [
                    {
                        "id":                   "ncPredispPopup7Label",
                        "elementType":          "tippopuplabel",
                        "displayLabelID":       "SELECT_RESPONSIBLE_WORK_CENTER",
                        "isVisible":            true,
                        "cssClassLabel":        "col-sm-12",
                        "cssClassParent":       "col-sm-12",
                        "cssStyle":             {'font-weight': '700', 'margin-top': '10px', 'text-align': 'center'}
                    }
                ]
            }
        ]         
    }
}
