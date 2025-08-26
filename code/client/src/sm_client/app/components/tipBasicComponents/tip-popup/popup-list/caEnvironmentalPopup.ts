import { TIP_POPUP_IDS } from "../../../common/enums-angular";
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const caEnvironmentalPopup: TipPopupUiElement = {
    "popupId":          TIP_POPUP_IDS.CA_ENVIRONMENTAL_POPUP,
    "popupTitle":       "CA_ENVIRONMENTAL_POPUP",
    "model":            "caEnvironmentalPopupList",
    "moduleType":       "CA",
    "auditTrail":       false,
    "elements":         [],

    prepareElements(self: TipPopupComponent) {
        let dataSource = self.currentPopupData;
        let dataSourceName = "currentPopupData";
        let isReadOnly = self.screenIsViewOnly;
        let elementList: TipQaUiElement[] = [
            {
                "id":                   "lineItemNumber",
                "elementType":          "tippopupinput",
                "displayLabelID":       "LINE",
                "isVisible":            true,
                "isReadOnly":           true,
                "dataSource":           dataSource,
                "dataSourceName":       dataSourceName,
                "bindValue":            "caLetter",
                "cssClass":             "col-sm-1 tip-pop-up-box-1 form-control",
                "cssClassLabel":        "col-sm-4",
                "cssClassParent":       "col-sm-3 margin-b-10 form-inline"
            },
            {
                "id":                   "staticText",
                "elementType":          "tippopuplabel",
                "displayLabelID":       "MANAGER_TEAM_ADVISORS_INVESTIGATION_ACCIDENT",
                "isVisible":            true,
                "cssClassLabel":        "col-sm-12",
                "cssClassParent":       "col-sm-9 margin-b-10",
                "cssStyle":             {'font-weight': 'bold'}
            },
            {
                "id":                   "personnelGroup",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "PERSONNEL",
                "isVisible":            true,
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
                "subElements":          [
                    {
                        "id":                   "personnelId",
                        "elementType":          "tippopupsearchableinput",
                        "displayLabelID":       "PERSONNEL_ID",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "personnelId",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openLoginIdFindForm.bind(self, "personnelId"),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-130px form-control",
                        "cssClassLabel":        "col-sm-6",
                        "cssClassParent":       "col-sm-4 margin-b-10",
                        "iconPosition":         "icon-position-5"
                    },
                    {
                        "id":                   "gender",
                        "elementType":          "tippopupdropdown",
                        "displayLabelID":       "SEX",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "dropdownselection":    "genderList",
                        "bindValue":            "gender",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-1 form-control",
                        "cssClassLabel":        "col-sm-6",
                        "cssClassParent":       "col-sm-4 margin-b-10"
                    },
                    {
                        "id":                   "workShift",
                        "elementType":          "tippopupdropdown",
                        "displayLabelID":       "WORK_SHIFT",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "dropdownselection":    "workShiftList",
                        "bindValue":            "workShift",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-130px form-control",
                        "cssClassLabel":        "col-sm-6",
                        "cssClassParent":       "col-sm-4 margin-b-10"
                    },
                    {
                        "id":                   "deptNum",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "DEPARTMENT_NUMBER",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "deptNum",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "jobCode",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "JOB_CODE",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "jobCode",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "firstname",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "FIRST_NAME",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "firstname",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "dateOfIncident",
                        "elementType":          "tippopupdatetime",
                        "displayLabelID":       "DATE_OF_INCIDENT",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "dateOfIncident",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "lastname",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "LAST_NAME",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "lastname",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "incidentLocation",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "INCIDENT_LOCATION",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "incidentLocation",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "dateOfBirth",
                        "elementType":          "tippopupdate",
                        "displayLabelID":       "DATE_OF_BIRTH",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "dateOfBirth",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "equipmentInvolved",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "EQUIPMENT_INVOLVED",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "equipmentInvolved",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    }
                ]
            },
            {
                "id":                   "reportedByGroup",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "REPORTED_BY",
                "isVisible":            true,
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
                "subElements":          [
                    {
                        "id":                   "reportedBy",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "REPORTED_BY",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedBy",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "reportedByPhoneNum",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "PHONE_NUMBER",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedByPhoneNum",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "reportedByDeptNum",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "DEPARTMENT_NUMBER",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedByDeptNum",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "dateReported",
                        "elementType":          "tippopupdatetime",
                        "displayLabelID":       "DATE_REPORTED",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "dateReported",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    }
                ]
            },
            {
                "id":                   "reportedToGroup",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "REPORTED_TO",
                "isVisible":            true,
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
                "subElements":          [
                    {
                        "id":                   "reportedTo",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "REPORTED_TO",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedTo",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "reportedToPhoneNum",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "PHONE_NUMBER",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedToPhoneNum",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "reportedToDeptNum",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "DEPARTMENT_NUMBER",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedToDeptNum",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "reportedToJobCode",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "JOB_CODE",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedToJobCode",
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    }
                ]
            }
        ];
       
        this.elements = elementList;        
    }
}