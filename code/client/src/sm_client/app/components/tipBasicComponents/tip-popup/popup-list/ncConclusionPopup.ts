import { TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular"
import { TipGridColumn } from "../../grid/grid.types";
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncConclusionPopup: TipPopupUiElement = {
    "popupId":          TIP_POPUP_IDS.NC_CONCLUSION_POPUP,
    "popupTitle":       "NC_CONCLUSION_POPUP",
    "popupAuditTitle":  "NC_CONCLUSION_POPUP_HISTORY",
    "model":            "ncConclusionPopupList",
    "moduleType":       "NC",
    "auditTrail":       true,
    "elements":         [],

    prepareElements(self: TipPopupComponent, fromAuditTrail: boolean = false) {
        let dataSource = fromAuditTrail ? self.currentPopupHistData : self.currentPopupData;
        let dataSourceName = fromAuditTrail ? "currentPopupHistData" : "currentPopupData";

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
            "id":                   "ncCaLine",
            "elementType":          "tippopupinput",
            "displayLabelID":       "LINE",
            "isVisible":            true,
            "isReadOnly":           true,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "bindValue":            "ncLetter",
            "cssClass":             "col-sm-7 tip-pop-up-box-1 form-control",
            "cssClassLabel":        "col-sm-5",
            "cssClassParent":       "col-sm-2 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "dateRevised",
            "elementType":          "tippopupdatetime",
            "displayLabelID":       "DATE_REVISED",
            "isVisible":            true,
            "isReadOnly":           true,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "bindValue":            "dateModified",
            "cssClass":             "col-sm-6 form-control",
            "cssStyle":             {'width': '160px !important'},
            "cssClassLabel":        "col-sm-6",
            "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline",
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
            "cssClassParent":       "col-sm-3 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "methodCode",
            "elementType":          "tippopupinputwithdropdown",
            "displayLabelID":       "METHOD_CODE",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "dropdownselection":    "methodCodeList",
            "bindValue":            "methodCode",
            "ngChangeEvent":        self.dataModified.bind(self),
            "cssClass":             "col-sm-8",
            "cssClassLabel":        "col-sm-4",
            "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "resultCode",
            "elementType":          "tippopupinputwithdropdown",
            "displayLabelID":       "RESULT_CODE",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "dropdownselection":    "resultCodeList",
            "bindValue":            "resultCode",
            "ngChangeEvent":        self.dataModified.bind(self),
            "cssClass":             "col-sm-8",
            "cssClassLabel":        "col-sm-4",
            "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "conclusionCode",
            "elementType":          "tippopupinputwithdropdown",
            "displayLabelID":       "CONCLUSION_CODE",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "dropdownselection":    "conclusionCodeList",
            "bindValue":            "conclusionCode",
            "ngChangeEvent":        self.dataModified.bind(self),
            "cssClass":             "col-sm-8",
            "cssClassLabel":        "col-sm-4",
            "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
        }, {
            "id":                   "remedialActionCode",
            "elementType":          "tippopupinputwithdropdown",
            "displayLabelID":       "REMEDIAL_ACTION_CODE",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly || fromAuditTrail,
            "dataSource":           dataSource,
            "dataSourceName":       dataSourceName,
            "dropdownselection":    "remedialActionCodeList",
            "bindValue":            "remedialActionCode",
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
                "id":           "methodCode",
                "alignment":    "center",
                "dataField":    "methodCode",
                "caption":      lang['METHOD_CODE'],
                "allowEditing": false
            },
            {
                "id":           "resultCode",
                "alignment":    "center",
                "dataField":    "resultCode",
                "caption":      lang['RESULT_CODE'],
                "allowEditing": false
            },
            {
                "id":           "conclusionCode",
                "alignment":    "center",
                "dataField":    "conclusionCode",
                "caption":      lang['CONCLUSION_CODE'],
                "allowEditing": false
            },
            {
                "id":           "remedialActionCode",
                "alignment":    "center",
                "dataField":    "remedialActionCode",
                "caption":      lang['REMEDIAL_ACTION_CODE'],
                "allowEditing": false
            },
            {
                "id":           "dateRevised",
                "alignment":    "center",
                "dataField":    "dateModified",
                "dataType":     "date",
                "format":       "MM/dd/yyyy hh:mm:ss a",
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false
            },
            {
                "id":           "revisedBy",
                "alignment":    "center",
                "dataField":    "whoModified",
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            }
        ];
        return columns;
    }
}