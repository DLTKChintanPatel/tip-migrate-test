import { TIP_POPUP_IDS } from "../../../common/enums-angular";
import { TipGridColumn } from "../../grid/grid.types";
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncDeviceHistoryPopup: TipPopupUiElement = {
    "popupId":          TIP_POPUP_IDS.NC_DEVICE_HISTORY_POPUP,
    "popupTitle":       "NC_DEVICE_HISTORY_POPUP",
    "popupAuditTitle":  "NC_DEVICE_HISTORY_POPUP_HISTORY",
    "model":            "ncDeviceHistoryPopupList",
    "moduleType":       "NC",
    "auditTrail":       true,
    "elements":         [],

    prepareElements(self: TipPopupComponent, fromAuditTrail: boolean = false) {
               let dataSource = fromAuditTrail ? self.currentPopupHistData : self.currentPopupData;
               let dataSourceName = fromAuditTrail ? "currentPopupHistData" : "currentPopupData";
               let isReadOnly = self.screenIsViewOnly || fromAuditTrail;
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
                   "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline",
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
                   "cssStyle":             {'width': '150px !important'},
                   "cssClassLabel":        "col-sm-6",
                   "cssClassParent":       "col-sm-5 tip-pop-up-parent-div form-inline",
               },{
                   "id":                   "revisedBy",
                   "elementType":          "tippopupinput",
                   "displayLabelID":       "REVISED_BY",
                   "isVisible":            true,
                   "isReadOnly":           true,
                   "dataSource":           dataSource,
                   "dataSourceName":       dataSourceName,
                   "bindValue":            "whoModified",
                   "cssClass":             "col-sm-6 tip-pop-up-box-width-100px form-control",
                   "cssStyleParent":       {'padding-left': '25px'},
                   "cssClassLabel":        "col-sm-6",
                   "cssClassParent":       "col-sm-3 tip-pop-up-parent-div form-inline",
               }, {
                   "id":                   "manufacturerDate",
                   "elementType":          "tippopupdate",
                   "displayLabelID":       "MANUFACTURER_DATE",
                   "isVisible":            true,
                   "isReadOnly":           isReadOnly,
                   "dataSource":           dataSource,
                   "dataSourceName":       dataSourceName,
                   "bindValue":            "manufactureDate",
                   "ngChangeEvent":        self.dataModified.bind(self),
                   "cssClass":             "col-sm-6 tip-pop-up-box-width-150px form-control",
                   "cssClassLabel":        "col-sm-6",
                   "cssClassParent":       "col-sm-5 tip-pop-up-parent-div form-inline",
               },{
                    "id":                   "complaintCodeGroup",
                    "elementType":          "tippopupgroupbox",
                    "displayGrouBoxTitle":  "COMPLAINT_CODE",
                    "isVisible":            true,
                    "cssClassParent":       "col-sm-7 tip-pop-up-parent-div form-inline",
                    "subElements":          [
                        {
                            "id":                   "complaintCode",
                            "elementType":          "tippopupinput",
                            "isVisible":            true,
                            "drawRedBorder":        false,
                            "isReadOnly":           true,
                            "dataSource":           dataSource,
                            "dataSourceName":       dataSourceName,
                            "bindValue":            "complaintCode",
                            "ngChangeEvent":        self.dataModified.bind(self),
                            "maxlength":            9,
                            "cssClass":             "col-sm-12 tip-pop-up-box-2   form-control",
                            "cssClassParent":       "col-sm-4   form-inline"
                        
                        },
                        {
                            "id":                   "complaintDesc",
                            "elementType":          "tippopupinput",
                            "isVisible":            true,
                            "isReadOnly":           true,
                            "dataSource":           dataSource,
                            "dataSourceName":       dataSourceName,
                            "bindValue":            "complaintDesc",
                            "ngChangeEvent":        self.dataModified.bind(self),
                            "cssClass":             "col-sm-12 tip-pop-up-box-3   form-control",
                            "cssClassParent":       "col-sm-8   form-inline"
                        }
                    ]
            }, {
                   "id":                   "expirationDate",
                   "elementType":          "tippopupdate",
                   "displayLabelID":       "EXPIRATION_DATE",
                   "isVisible":            true,
                   "isReadOnly":           isReadOnly,
                   "dataSource":           dataSource,
                   "dataSourceName":       dataSourceName,
                   "bindValue":            "expirationDate",
                   "ngChangeEvent":        self.dataModified.bind(self),
                   "cssClass":             "col-sm-6 tip-pop-up-box-width-150px form-control",
                   "cssClassLabel":        "col-sm-4",
                   "cssStyleLabel":        {'margin-right': '23px', 'margin-left': '12px'},
                   "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
            }, {
                    "id":                   "assignedTo",
                    "elementType":          "tippopupsearchableinput",
                    "displayLabelID":       "ASSIGNED_TO",
                    "isVisible":            true,
                    "isReadOnly":           isReadOnly,
                    "dataSource":           dataSource,
                    "dataSourceName":       dataSourceName,
                    "bindValue":            "investAssignedTo",
                    "ngChangeEvent":        self.dataModified.bind(self),
                    "ngClickEvent":         self.openLoginIdFindForm.bind(self, "investAssignedTo"),
                    "cssClass":             "col-sm-6 tip-pop-up-box-width-150px form-control",
                    "cssClassLabel":        "col-sm-6",
                    "cssClassParent":       "col-sm-6 tip-pop-up-parent-div form-inline",
                    "cssStyleParent":       {'padding-left': '140px'},
                    "iconPosition":         "icon-position-4"
            }, {
                    "id":                   "investigationRequired",
                    "elementType":          "tippopupcheckbox",
                    "displayLabelID":       "INVESTIGATION_REQ",
                    "isVisible":            true,
                    "isReadOnly":           isReadOnly,
                    "ngChangeEvent":        self.dataModified.bind(self),
                    "dataSource":           dataSource,
                    "dataSourceName":       dataSourceName,
                    "bindValue":            "investRequired",
                    "cssClassLabel":        "col-sm-10",
                    "cssClassParent":       "col-sm-4 tip-pop-up-parent-div form-inline",
            }, {
                   "id":                   "dateAssigned",
                   "elementType":          "tippopupdate",
                   "displayLabelID":       "DATE_ASSIGNED",
                   "isVisible":            true,
                   "isReadOnly":           isReadOnly,
                   "dataSource":           dataSource,
                   "dataSourceName":       dataSourceName,
                   "bindValue":            "dateInvestAssigned",
                   "ngChangeEvent":        self.dataModified.bind(self),
                   "cssClass":             "col-sm-6 tip-pop-up-box-width-150px form-control",
                   "cssClassLabel":        "col-sm-6",
                   "cssClassParent":       "col-sm-8 tip-pop-up-parent-div form-inline",
                   "cssStyleParent":       {'padding-left': '300px'},
                   "iconPosition":         "icon-position-4"
            }, {
                    "id":                   "comments",
                    "elementType":          "tippopuptextarea",
                    "displayLabelID":       "COMMENTS",
                    "isVisible":            true,
                    "isReadOnly":           isReadOnly,
                    "dataSource":           dataSource,
                    "dataSourceName":       dataSourceName,
                    "bindValue":            "commentsText",
                    "ngChangeEvent":        self.textAreaFieldEdited.bind(self, "isCommentsRevised"),
                    "cssClass":             "col-sm-1",
                    "cssClassLabel":        "col-sm-12",
                    "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
                    "cssStyleLabel":        {'text-align': 'left'},
                    "cssStyle":             {'width': '100%'},
                    "height":               "120px",
                    "cssStyleParent":       {'padding': '0px 15px 0px 120px'}
            },

        ];
       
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
                "id":           "manufactureDate",
                "alignment":    "center",
                "dataField":    "manufactureDate",
                "dataType":     "date",
                "caption":      lang['MANUFACTURER_DATE'],
                "format":       "MM/dd/yyyy",
                "allowEditing": false
            },
            {
                "id":           "expirationDate",
                "alignment":    "center",
                "dataField":    "expirationDate",
                "dataType":     "date",
                "caption":      lang['EXPIRATION_DATE'],
                "format":       "MM/dd/yyyy",
                "allowEditing": false
            },
            {
                "id":           "investRequired",
                "alignment":    "center",
                "dataField":    "investRequired",
                "caption":      lang['INVESTIGATION_REQ'],
                "allowEditing": false
            },
            {
                "id":           "investAssignedTo",
                "alignment":    "center",
                "dataField":    "investAssignedTo",
                "caption":      lang['ASSIGNED_TO'],
                "allowEditing": false
            },
            {
                "id":           "dateInvestAssigned",
                "alignment":    "center",
                "dataField":    "dateInvestAssigned",
                "dataType":     "date",
                "caption":      lang['DATE_ASSIGNED'],
                "format":       "MM/dd/yyyy",
                "allowEditing": false
            },
            {
                "id":           "whoModified",
                "alignment":    "center",
                "dataField":    "whoModified",
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            },
            {
                "id":           "dateModified",
                "alignment":    "center",
                "dataField":    "dateModified",
                "dataType":     "date",
                "caption":      lang['DATE_REVISED'],
                "format":       "MM/dd/yyyy hh:mm:ss a",
                "allowEditing": false
            }
        ];
        return columns;
    }
}
