import { TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular"
import { TipGridColumn } from "../../grid/grid.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncPredispPopup13: TipPopupUiElement = {
    "popupId": TIP_POPUP_IDS.NC_PREDISP_POPUP_13,
    "popupTitle": "NC_PREDISP_POPUP_13",
    "popupAuditTitle":  "NC_PREDISP_POPUP_13_HISTORY",
    "model": "ncGenericPop13List",
    "moduleType": "NC",
    "auditTrail": true,
    "elements":     [],

    prepareElements(self: TipPopupComponent, fromAuditTrail: boolean = false) {
        let dataSource = fromAuditTrail ? self.currentPopupHistData : self.currentPopupData;
        let dataSourceName = fromAuditTrail ? "currentPopupHistData" : "currentPopupData";
        this.elements = [
            {
                "id":                   "ncLine",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          [
                    fromAuditTrail ? {}:
                    {
                        "id":                   "ncGenericPop13ncLine",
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
                    
                    }],
                 "cssClassParent":       "col-sm-12  form-inline"
            },
            {
                "id":                   "ncGenericPop13RevisionDataId",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "REVISION",
                "isVisible":            true,
                "subElements":          [
                    {
                        "id":                   "ncGenericPop13Revision",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "REVISION",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "revision",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            9,
                        "cssClass":             "col-sm-6 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-3 no-padding",
                        "cssClassParent":       "col-sm-4   form-inline"
                    
                    },
                    {
                        "id":                   "ncGenericPop13DateModified",
                        "elementType":          "tippopupdate",
                        "displayLabelID":       "DATE_REVISED",
                        "isVisible":            true,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "dateModified",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-4 no-padding",
                        "cssClassParent":       "col-sm-4   form-inline"
                    },
                    {
                        "id":                   "ncGenericPop13DateWhoModified",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "REVISED_BY",
                        "isVisible":            true,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "whoModified",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-1   form-control",
                        "cssClassLabel":        "col-sm-4 no-padding",
                        "cssClassParent":       "col-sm-4   form-inline"
                    }]
            },
            {
                "id":                   "ncGenericPop13DataId",
                "elementType":          "tippopupgroup",
                "isVisible":            true,
                "subElements":          
                fromAuditTrail ? [
                    // view from audit trail 
                    {
                        "id":                   "ncGenericPop13EscapeType",
                        "elementType":          "tippopupDropdownWithDescription",
                        "displayLabelID":       "ESCAPE_TYPE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,            
                        "dropdownselection":    "escapeTypeList",
                        "codePropertyName":        "codeId",
                        "descriptionPropertyName": "codeDesc",
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "escapeType",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            3,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2  form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    
                    },{
                        "id":                   "ncGenericPop13DepartmentResponsibleList",
                        "elementType":          "tippopupDropdownWithDescription",
                        "displayLabelID":       "DEPARTMENT_BELIEVED_RESPONSIBLE",
                        "isVisible":            true,
                        "isReadOnly":           true,
                        "dropdownselection":    "departmentResponsibleList",
                        "codePropertyName":        "codeId",
                        "descriptionPropertyName": "codeDesc",
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "departmentResp",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            10,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13RespForDefect1",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "RESP_FOR_DEFECT_1",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "respForDefect1",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            8,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    
                    },{
                        "id":                   "ncGenericPop13MachineNumber",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "MACHINE_NUMBER",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "machineNumber",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            8,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13RespForDefect2",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "RESP_FOR_DEFECT_2",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "respForDefect2",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            8,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    
                    },{
                        "id":                   "ncLincGenericPop13OperationNumber",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "OPERATION_NUMBER",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "operationNumber",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            4,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6  form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13Optional1",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "OPTIONAL_1",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "optional1",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openLoginIdFindForm.bind(self),
                        "maxlength":            20,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    }, {
                        "id":                   "ncGenericPop13WorkCenterResp",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "WORK_CENTER_RESPONSIBLE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "workCenterResp",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            30,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13Optional2",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "OPTIONAL_2",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "optional2",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openLoginIdFindForm.bind(self),
                        "maxlength":            20,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13EmailSent",
                        "elementType":          "tippopupcheckboxWithTextRight",
                        "displayLabelID":       "EMAIL_SENT",
                        "displayLabelIDRight":       "EMAIL_SENT_READ_ONLY",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "emailSent",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            1,
                        "cssClass":             "col-sm-6  form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'},
                        "cssStyleLabel" :       {'padding-top': '10px'},
                        "cssStyleLabelRight" :       {'padding-top': '10px'}
                    },
                    {
                        "id":                   "ncGenericPop13DateEmailSent",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "DATE_EMAIL_SENT",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "dateEmailSent",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        //"maxlength":            23,
                        "cssClass":             "col-sm-6 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-6 text-right",
                        "cssClassParent":       "col-sm-6   form-inline",
                        "cssStyleParent":       {'margin-top': '2px', 'float' : 'right'}
                    }] : 
                
                [ 
                    // view from pop-up 
                    {
                        "id":                   "ncGenericPop13EscapeType",
                        "elementType":          "tippopupDropdownWithDescription",
                        "displayLabelID":       "ESCAPE_TYPE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,            
                        "dropdownselection":    "escapeTypeList",
                        "codePropertyName":        "codeId",
                        "descriptionPropertyName": "codeDesc",
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "escapeType",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            3,
                        "cssClass":             "col-sm-8 tip-pop-up-box-4  form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    
                    },{
                        "id":                   "ncGenericPop13RespForDefect1",
                        "elementType":          "tippopupsearchableinput",
                        "displayLabelID":       "RESP_FOR_DEFECT_1",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "respForDefect1",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openLoginIdFindForm.bind(self, 1),
                        "maxlength":            8,
                        "iconPosition" :        "tip-pop-up-icon-position-2",
                        "cssClass":             "col-sm-8 tip-pop-up-box-4   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    
                    },{
                        "id":                   "ncGenericPop13RespForDefect2",
                        "elementType":          "tippopupsearchableinput",
                        "displayLabelID":       "RESP_FOR_DEFECT_2",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "respForDefect2",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openLoginIdFindForm.bind(self, 2),
                        "maxlength":            8,
                        "iconPosition" :        "tip-pop-up-icon-position-2",
                        "cssClass":             "col-sm-8 tip-pop-up-box-4   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    
                    },{
                        "id":                   "ncGenericPop13Optional1",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "OPTIONAL_1",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "optional1",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            20,
                        "cssClass":             "col-sm-8 tip-pop-up-box-3   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },  
                    {
                        "id":                   "ncGenericPop13Optional2",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "OPTIONAL_2",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "optional2",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            20,
                        "cssClass":             "col-sm-8 tip-pop-up-box-3   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13DepartmentResponsibleList",
                        "elementType":          "tippopupDropdownWithDescription",
                        "displayLabelID":       "DEPARTMENT_BELIEVED_RESPONSIBLE",
                        "isVisible":            true,
                        "drawRedBorder":        true,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dropdownselection":    "departmentResponsibleList",
                        "codePropertyName":        "codeId",
                        "descriptionPropertyName": "codeDesc",
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "departmentResp",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            10,
                        "cssClass":             "col-sm-8 tip-pop-up-box-4   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13MachineNumber",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "MACHINE_NUMBER",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "machineNumber",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            8,
                        "cssClass":             "col-sm-8 tip-pop-up-box-3   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncLincGenericPop13OperationNumber",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "OPERATION_NUMBER",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "operationNumber",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            4,
                        "cssClass":             "col-sm-8 tip-pop-up-box-2   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13WorkCenterResp",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "WORK_CENTER_RESPONSIBLE",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           self.screenIsViewOnly,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "workCenterResp",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            30,
                        "cssClass":             "col-sm-8 tip-pop-up-box-4   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    },{
                        "id":                   "ncGenericPop13EmailSent",
                        "elementType":          "tippopupcheckboxWithTextRight",
                        "displayLabelID":       "EMAIL_SENT",
                        "displayLabelIDRight":  "EMAIL_SENT_READ_ONLY_SEE_AUDIT_TRAIL",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "emailSent",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "maxlength":            1,
                        "cssClass":             "col-sm-2  form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'},
                        "cssStyleLabel" :       {'padding-top': '10px'},
                        "cssStyleLabelRight" :  {'padding-top': '10px'}
                        
                    },
                    {
                        "id":                   "ncGenericPop13DateEmailSent",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "DATE_EMAIL_SENT",
                        "isVisible":            true,
                        "drawRedBorder":        false,
                        "isReadOnly":           true,
                        "dataSource":           self.currentPopupData,
                        "dataSourceName":       "currentPopupData",
                        "bindValue":            "dateEmailSent",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        //"maxlength":            23,
                        "cssClass":             "col-sm-8 tip-pop-up-box-3   form-control",
                        "cssClassLabel":        "col-sm-4 text-right",
                        "cssClassParent":       "col-sm-12   form-inline",
                        "cssStyleParent":       {'margin-top': '2px'}
                    }],
                "cssStyleParent":       {'padding': '10px', 'margin-top': '2px'},
                 "cssClassParent":       "col-sm-12  form-inline"
            }];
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
                "id":           "escapeType",
                "alignment":    "center",
                "dataField":    "escapeType",
                "caption":      lang['ESCAPE_TYPE'],
                "allowEditing": false
            },
            {
                "id":           "respForDefect1",
                "alignment":    "center",
                "dataField":    "respForDefect1",
                "caption":      lang['RESP_FOR_DEFECT_1'],
                "allowEditing": false
            },
            {
                "id":           "respForDefect2",
                "alignment":    "center",
                "dataField":    "respForDefect2",
                "caption":      lang['RESP_FOR_DEFECT_2'],
                "allowEditing": false
            },
            {
                "id":           "optional1",
                "alignment":    "center",
                "dataField":    "optional1",
                "caption":      lang['OPTIONAL_1'],
                "allowEditing": false
            },
            {
                "id":           "optional2",
                "alignment":    "center",
                "dataField":    "optional2",
                "dataType":     "date",
                "caption":      lang['OPTIONAL_2'],
                "allowEditing": false
            },
            {
                "id":           "departmentResp",
                "alignment":    "center",
                "dataField":    "departmentResp",
                "caption":      lang['DEPARTMENT_BELIEVED_RESPONSIBLE'],
                "allowEditing": false
            },
            {
                "id":           "machineNumber",
                "alignment":    "center",
                "dataField":    "machineNumber",
                "caption":      lang['MACHINE_NUMBER'],
                "allowEditing": false
            },
            {
                "id":           "operationNumber",
                "alignment":    "center",
                "dataField":    "operationNumber",
                "caption":      lang['OPERATION_NUMBER'],
                "allowEditing": false
            },
            {
                "id":           "workCenterResp",
                "alignment":    "center",
                "dataField":    "workCenterResp",
                "caption":      lang['WORK_CENTER_RESPONSIBLE'],
                "allowEditing": false
            },
            {
                "id":           "emailSent",
                "alignment":    "center",
                "dataField":    "emailSent",
                "caption":      lang['EMAIL_SENT'],
                "allowEditing": false
            },
            {
                "id":           "dateModified",
                "alignment":    "center",
                "dataField":    "dateModified",
                "caption":      lang['DATE_REVISED'],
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
                "id":           "dateEmailSent",
                "alignment":    "center",
                "dataField":    "dateEmailSent",
                "caption":      lang['DATE_EMAIL_SENT'],
                "allowEditing": false
            }
        ];
        return columns;
    }
}