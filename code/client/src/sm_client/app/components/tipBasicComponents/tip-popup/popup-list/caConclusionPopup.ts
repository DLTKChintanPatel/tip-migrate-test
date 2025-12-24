import { TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular"
import { TipGridColumn } from "../../grid/grid.types";
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const caConclusionPopup: TipPopupUiElement = {
    "popupId":          TIP_POPUP_IDS.CA_CONCLUSION_POPUP,
    "popupTitle":       "CA_CONCLUSION_POPUP",
    "popupAuditTitle":  "CA_CONCLUSION_POPUP_HISTORY",
    "model":            "caConclusionPopupList",
    "moduleType":       "CA",
    "auditTrail":       true,
    "elements":         [],

    prepareElements(self: TipPopupComponent, fromAuditTrail: boolean = false) {
        let dataSource = fromAuditTrail ? self.currentPopupHistData : self.currentPopupData;
        let dataSourceName = fromAuditTrail ? "currentPopupHistData" : "currentPopupData";
        let drawRedBorder = self.isRequired && !self.screenIsViewOnly && !fromAuditTrail;

        let elementList: TipQaUiElement[] = [{
            "id":                   "revision",
            "elementType":          "tippopupinput",
            "displayLabelID":       "REVISION",
            "isVisible":            true,
            "isReadOnly":           true,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "bindValue":            "revision",
            "cssClass":             "col-sm-6 tip-pop-up-box-1 form-control",
            "cssClassLabel":        "col-sm-6",
            "cssClassParent":       "col-sm-3 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "dateModified",
            "elementType":          "tippopupdatetime",
            "displayLabelID":       "DATE_REVISED",
            "isVisible":            true,
            "isReadOnly":           true,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "bindValue":            "dateModified",
            "cssClass":             "col-sm-6 form-control",
            "cssClassLabel":        "col-sm-6",
            "cssClassParent":       "col-sm-5 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "revisedBy",
            "elementType":          "tippopupinput",
            "displayLabelID":       "REVISED_BY",
            "isVisible":            true,
            "isReadOnly":           true,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "bindValue":            "whoModified",
            "cssClass":             "col-sm-6 tip-pop-up-box-2 form-control",
            "cssClassLabel":        "col-sm-6",
            "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "validationRequired",
            "elementType":          "tippopupinputwithdropdown",
            "displayLabelID":       "VALIDATION_REQUIRED",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "drawRedBorder":        drawRedBorder,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "dropdownselection":    "validationRequiredList",
            "bindValue":            "validationRequired",
            "ngChangeEvent":        self.dataModified.bind(self),
            "cssClass":             "col-sm-8",
            "cssClassLabel":        "col-sm-4",
            "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "verified",
            "elementType":          "tippopupinputwithdropdown",
            "displayLabelID":       "VERIFIED",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "drawRedBorder":        drawRedBorder,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "dropdownselection":    "verifiedList",
            "bindValue":            "verified",
            "ngChangeEvent":        self.dataModified.bind(self),
            "cssClass":             "col-sm-8",
            "cssClassLabel":        "col-sm-4",
            "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "caEffectivityRequired",
            "elementType":          "tippopupinputwithdropdown",
            "displayLabelID":       "CA_EFFECTIVITY_REQUIRED",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "drawRedBorder":        drawRedBorder,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "dropdownselection":    "caEffectivityRequiredList",
            "bindValue":            "caEffectivityRequired",
            "ngChangeEvent":        self.dataModified.bind(self),
            "cssClass":             "col-sm-8",
            "cssClassLabel":        "col-sm-4",
            "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "adverseEffectOnDevice",
            "elementType":          "tippopupinputwithdropdown",
            "displayLabelID":       "ADVERSE_EFFECT_ON_DEVICE",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "drawRedBorder":        drawRedBorder,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "dropdownselection":    "adverseEffectOnDeviceList",
            "bindValue":            "adverseEffectOnDevice",
            "ngChangeEvent":        self.dataModified.bind(self),
            "cssClass":             "col-sm-8",
            "cssClassLabel":        "col-sm-4",
            "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "commnetBox",
            "elementType":          "tippopuptextarea",
            "displayLabelID":       "COMMENTS",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "bindValue":            "commentsText",
            "ngChangeEvent":        self.textAreaFieldEdited.bind(self, "isCommentsRevised"),
            "height":               "150px",
            "cssClass":             "col-sm-10",
            "cssClassLabel":        "col-sm-2",
            "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        }];

        this.elements = elementList;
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
                "id":           "validationRequired",
                "alignment":    "center",
                "dataField":    "validationRequired",
                "caption":      lang['VALIDATION_REQUIRED'],
                "allowEditing": false
            },
            {
                "id":           "verified",
                "alignment":    "center",
                "dataField":    "verified",
                "caption":      lang['VERIFIED'],
                "allowEditing": false
            },
            {
                "id":           "caEffectivityRequired",
                "alignment":    "center",
                "dataField":    "caEffectivityRequired",
                "caption":      lang['CA_EFFECTIVITY_REQUIRED'],
                "allowEditing": false
            },
            {
                "id":           "adverseEffectOnDevice",
                "alignment":    "center",
                "dataField":    "adverseEffectOnDevice",
                "caption":      lang['ADVERSE_EFFECT_ON_DEVICE'],
                "allowEditing": false
            },
            {
                "id":           "dateModified",
                "alignment":    "center",
                "dataField":    "dateModified",
                "dataType":     "date",
                "format":       "MM/dd/yyyy hh:mm:ss a",
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false
            },
            {
                "id":           "whoModified",
                "alignment":    "center",
                "dataField":    "whoModified",
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            }
        ];
        return columns;
    }
}