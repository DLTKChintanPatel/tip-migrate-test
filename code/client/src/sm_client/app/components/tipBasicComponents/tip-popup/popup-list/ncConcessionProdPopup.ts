import { TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular";
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"
import * as lodash from 'lodash';

export const ncConcProdPermitPopup: TipPopupUiElement = {
    "popupId":      TIP_POPUP_IDS.NC_CONC_PROD_PERMIT_POPUP,
    "popupTitle":   "NC_CONC_PROD_PERMIT_POPUP",
    "model":        "ncConcProdPemitPopupList",
    "moduleType":   "NC",
    "auditTrail":   false,
    "elements":     [],

    prepareElements(self: TipPopupComponent) {
        this.elements = [
            {
                "id":                   "ncConcProdPermitPopupNcLine",
                "elementType":          "tippopupinput",
                "displayLabelID":       "LINE",
                "isVisible":            true,
                "isReadOnly":           true,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "ncLetterAndLineNumber",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-1 tip-pop-up-box-1 form-control",
                "cssClassLabel":        "col-sm-3",
                "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline",
            },
            {
                "id":                   "applicationForConProdPermitlabel",
                "elementType":          "tippopuplabel",
                "displayLabelID":       "APPLICATION_FOR_CONCESSION_PRODUCTION_PERMIT",
                "isVisible":            true,
                "cssClassLabel":        "col-sm-8",
                "cssClassParent":       "col-sm-7 tip-pop-up-parent-div",
                "cssStyleParent":       {'height': '34px'}
            },
            {
                "id":                   "ncConcProdPermitPopupReviewBy",
                "elementType":          "tippopupinput",
                "label":                "1. " + self.lang()["PARTS_HAVE_BEEN_REVIEWED"],
                "isVisible":            true,
                "isReadOnly":           true,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "insp",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-2 tip-pop-up-box-2 form-control",
                "cssClassLabel":        "col-sm-7",
                "cssClassParent":       "col-sm-7 form-inline",
                "cssStyleParent":       {'margin-bottom': '20px'}
            },
            {
                "id":                   "ncConcProdPermitPopupReviewDate",
                "elementType":          "tippopupdate",
                "label":                self.lang()["DATE"],
                "isVisible":            true,
                "isReadOnly":           true,
                "dataSource":           self.currentPopupData,
                "dataSourceName":       "currentPopupData",
                "bindValue":            "inspDate",
                "ngChangeEvent":        self.dataModified.bind(self),
                "cssClass":             "col-sm-6 tip-pop-up-box-2 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-3 form-inline",
                "cssStyleParent":       {'margin-bottom': '20px'}
            },
            {
                "id":                   "ncConcProdPermitPopupReviewButton",
                "elementType":          "tippopupbutton",
                "label":                self.lang()["REVIEWED"],
                "isVisible":            true,
                "ngClickEvent":         self.ncConcessionProdPopupReviewButtonClicked.bind(self),
                "isDisabled":           self.screenIsViewOnly,
                "cssClassParent":       "col-sm-2",
                "cssClass":             "btn btn-primary btn-md",
                "cssStyleParent":       {'margin-bottom': '20px'}

            },
            ...getNcConcessionProdPopupCodeCatResp(self),
            {
                "elementType":          "tippopuplabel",
                "label":                "* " + self.lang()["DELETE_AS_NECESSARY"],
                "isVisible":            true,
                "cssClassLabel":        "col-sm-4 pull-right",
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div",
                "cssStyleParent":       {'height': '34px'},
                "cssStyleLabel":        {'font-weight': 'bolder', 'font-size': '25px'}
            },
            ...getNcConcessionProdPopupEndorsment(self)
        ]         
    }
}

function getNcConcessionProdPopupCodeCatResp(self: TipPopupComponent): TipQaUiElement[] {
    let labels1 = [
        "2. " + self.lang()["AFFECT_ON_MAIN_CODE"], "*Safety", "*Performance", "*Interchangeability",
        "*Reliability", "*Maintainability", "*Functioning", "*Appearance"
    ];

    let labels2 = [ 
        "3. " + self.lang()["CONCESSION_CATEGORY"], "*Cat 1", "*Cat 2", "*Cat 3", "*Major", "*Minor"
    ]

    let labels3 = [ 
        "4. " + self.lang()["CUSTOMER_RESPONSE"], "*Approved","*Rejected", "*Noted"
    ]

    return createNcConcessionProdPopupElements(labels1, labels2, labels3, 'col-sm-4')
}

function getNcConcessionProdPopupEndorsment(self: TipPopupComponent): TipQaUiElement[] {
    let labels1 = [ 
        "5. " + self.lang()["CUSTOMER_ENDORSEMENT"], "Name", "Position", "Signature"
    ]

    let labels2 = [ 
        " ", "Name", "Position", "Signature"
    ]

    return createNcConcessionProdPopupElements(labels1, labels2, null, 'col-sm-6')
}

function createNcConcessionProdPopupElements(labels1: string[], labels2: string[], labels3: string[], cssClassParent: string): TipQaUiElement[] {

    let elements : TipQaUiElement[] = [];

    for(let i = 0; i < labels1.length; i++ ) {
        let obj: TipQaUiElement = {
            "elementType":          "tippopuplabel",
            "label":                " ",
            "isVisible":            true,
            "cssClassLabel":        "col-sm-12",
            "cssClassParent":       cssClassParent,
            "cssStyleParent":       {'height': '25px'},
            "cssStyle":             {}
        }

        if(i != 0) {
            obj.cssStyle['padding-left'] = '50px';
        }
        
        obj.label = labels1[i];
        elements.push(obj)
        
        if(labels2 != null && labels2.length > 0) {                
            let obj2 = lodash.cloneDeep(obj);
            obj2.label = i < labels2.length ?  labels2[i] : " ";
            elements.push(obj2)
        }

        if(labels3 != null && labels3.length > 0) { 
            let obj3 = lodash.cloneDeep(obj);
            obj3.label = i < labels3.length ?  labels3[i] : " ";
            elements.push(obj3)
        }
    }

    return elements;
}