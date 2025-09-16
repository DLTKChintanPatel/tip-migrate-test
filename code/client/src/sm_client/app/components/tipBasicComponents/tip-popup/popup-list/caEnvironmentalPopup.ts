import { TIP_POPUP_IDS } from "../../../common/enums-angular";
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component";
import { GridComponent } from "../../grid/grid.component";
import { TipGridColumn } from "../../grid/grid.types";
import { stubTrue } from "lodash";


export const caEnvironmentalPopup: TipPopupUiElement = {
    "popupId":          TIP_POPUP_IDS.CA_ENVIRONMENTAL_POPUP,
    "popupTitle":       "CA_ENVIRONMENTAL_POPUP",
    "model":            "caEnvironmentPopupList",
    "moduleType":       "CA",
    "auditTrail":       false,
    "saveGridDataOnOk": false,
    "elements":         [],

    prepareElements(self: TipPopupComponent) {
        let dataSource = self.currentPopupData;
        let dataSourceName = "currentPopupData";
        let isReadOnly = self.screenIsViewOnly;
        let personnelFieldMapping = {
            "personnelId": "personnelId", 
            "firstname": "firstname", 
            "lastname": "lastname", 
            "workShift": "workShift", 
            "jobCode": "jobCode",
            "deptNum": "deptNum"
        };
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
                        "maxlength":            50,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngBlurEvent":          self.onPersonnelIdBlur.bind(self, personnelFieldMapping),
                        "ngClickEvent":         self.openPersonnelIdFindForm.bind(self, personnelFieldMapping),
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
                        "maxlength":            1,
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
                        "isCapitalized":        true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "dropdownselection":    "workShiftList",
                        "bindValue":            "workShift",
                        "maxlength":            20,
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
                        "isCapitalized":        true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "deptNum",
                        "maxlength":            20,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "jobCode",
                        "elementType":          "tippopupsearchableinputwithdescription",
                        "displayLabelID":       "JOB_CODE",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "isCapitalized":        true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "jobCode",
                        "bindValue2":           "jobCodeDesc",
                        "maxlength":            20,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openJobCodeFindForm.bind(self, {
                            "jobCode": "jobCode", 
                            "jobCodeDesc": "jobCodeDesc"
                        }),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10",
                        "iconPosition":         "icon-position-5"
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
                        "maxlength":            80,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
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
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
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
                        "maxlength":            80,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "incidentLocation",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "INCIDENT_LOCATION",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "isCapitalized":        true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "incidentLocation",
                        "maxlength":            35,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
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
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "equipmentInvolved",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "EQUIPMENT_INVOLVED",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "isCapitalized":        true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "equipmentInvolved",
                        "maxlength":            30,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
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
                        "maxlength":            50,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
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
                        "maxlength":            25,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "reportedByDeptNum",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "DEPARTMENT_NUMBER",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "isCapitalized":        true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedByDeptNum",
                        "maxlength":            20,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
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
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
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
                        "maxlength":            50,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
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
                        "maxlength":            25,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "reportedToDeptNum",
                        "elementType":          "tippopupinput",
                        "displayLabelID":       "DEPARTMENT_NUMBER",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "isCapitalized":        true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedToDeptNum",
                        "maxlength":            20,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10"
                    },
                    {
                        "id":                   "reportedToJobCode",
                        "elementType":          "tippopupsearchableinputwithdescription",
                        "displayLabelID":       "JOB_CODE",
                        "isVisible":            true,
                        "isReadOnly":           isReadOnly,
                        "isCapitalized":        true,
                        "dataSource":           dataSource,
                        "dataSourceName":       dataSourceName,
                        "bindValue":            "reportedToJobCode",
                        "bindValue2":           "reportedToJobCodeDesc",
                        "maxlength":            20,
                        "ngChangeEvent":        self.dataModified.bind(self),
                        "ngClickEvent":         self.openJobCodeFindForm.bind(self, {
                            "jobCode": "reportedToJobCode", 
                            "jobCodeDesc": "reportedToJobCodeDesc"
                        }),
                        "cssClass":             "col-sm-6 tip-pop-up-box-width-220px form-control",
                        "cssClassLabel":        "col-sm-5",
                        "cssClassParent":       "col-sm-6 margin-b-10",
                        "iconPosition":         "icon-position-5"
                    }
                ]
            },
            {
                "id":                   "witnessGroup",
                "elementType":          "tippopupgroupbox",
                "displayGrouBoxTitle":  "WITNESS",
                "isVisible":            true,
                "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
                "subElements":          [
                    {
                        "id":                   "witnessGrid",
                        "elementType":          "grid",
                        "isVisible":            true,
                        "gridPopup": {
                            "resultsPropertyName": "caEnvironmentWitnessList",
                            "getGridColumns": (lang) => getWitnessGridColumns(lang, isReadOnly),
                            "editable": !isReadOnly,
                            "showCrudButtons": true,
                            "enableNavigation": true,
                            "selectedIndex": 0,
                            "originalGridData": [],
                            "currentGridData": [],
                            "gridDataEdited": false,
                            "newGridRecord": false,
                            "saveDataDisable": true,
                            "selectedRecord": null,
                            "editedRecordIndex": -1,
                            "createNewRecord": (self: TipPopupComponent) => ({
                                personnelId: '',
                                firstname: '',
                                lastname: '',
                                deptNum: '',
                                phoneNum: '',
                                businessUnit: self.currentPopupData?.businessUnit || '',
                                casn: self.currentPopupData?.casn || 0,
                                caLetter: self.currentPopupData?.caLetter || ''
                            }),
                            "personnelIdFieldMapping": {
                                "personnelId": "personnelId",
                                "firstname": "firstname", 
                                "lastname": "lastname",
                                "deptNum": "deptNum"
                            },
                            "jobCodeFieldMapping": {
                                "jobCode": "jobCode",
                                "jobCodeDesc": "jobCodeDesc"
                            },
                            "pkFieldName": "caEnvironmentWitnessPk",
                            "fieldTransformations": {
                                "deptNum": (value) => value ? value.toUpperCase() : ''
                            },
                            "fieldCssClasses": {
                                "deptNum": "uppercase"
                            }
                        }
                    }
                ]
            }
        ];
       
        this.elements = elementList;        
    }
}

function getWitnessGridColumns(lang: Map<string, string>, isReadOnly: boolean = false): TipGridColumn[] {
    return [
        {
            "alignment": 'center',
            "dataField": 'personnelId',
            "caption": lang['PERSONNEL_ID'],
            "allowEditing": !isReadOnly,
            "editCellTemplate": 'personnelIdEditTemplate',
            "cellTemplate": "personnelIdViewTemplate",
            "editorOptions": {
                "maxLength": 50
            }
        },
        {
            "alignment": 'center',
            "dataField": 'firstname',
            "caption": lang['FIRST_NAME'],
            "allowEditing": !isReadOnly,
            "editorOptions": {
                "maxLength": 80
            }
        },
        {
            "alignment": 'center',
            "dataField": 'lastname',
            "caption": lang['LAST_NAME'],
            "allowEditing": !isReadOnly,
            "editorOptions": {
                "maxLength": 80
            }
        },
        {
            "alignment": 'center',
            "dataField": 'deptNum',
            "caption": lang['DEPARTMENT_NUMBER'],
            "allowEditing": !isReadOnly,
            "editorOptions": {
                "maxLength": 20
            }
        },
        {
            "alignment": 'center',
            "dataField": 'phoneNum',
            "caption": lang['PHONE_NUMBER'],
            "allowEditing": !isReadOnly,
            "editorOptions": {
                "maxLength": 25
            }
        },
        {
            "alignment": 'center',
            "dataField": 'jobCode',
            "caption": lang['JOB_CODE'],
            "allowEditing": !isReadOnly,
            "editCellTemplate": 'jobCodeEditTemplate',
            "cellTemplate": "jobCodeViewTemplate",
            "editorOptions": {
                "maxLength": 20
            }
        }
    ];
}

