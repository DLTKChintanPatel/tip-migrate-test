// LINT_TAG A3CC5906C92ABAFF947A04EC1DA63830DAD132D8252A4145937CCDDEEDE03CDC
'use strict';
import $log from 'hlog';

class dmTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // caTaskPlanGridData(request) {
    //     return this.dataService.getCaTaskPlans(request).then(result => result.data);
    // }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    // getDmData(data) {
    //     let userData = this.dataService.getUser().getUserData();
    //     let request = {
    //         loginId: userData.loginId,
    //         businessUnit: userData.businessUnit,
    //         dmsn: data.dmsn,
    //         dmnumber: data.dmNumber,
    //         securityGroups: userData.securityGroups,
    //         siteCode: userData.restrictSupplierSite,
    //         supplierNumber: userData.restrictSupplier
    //     }
    //     return this.dataService.getDmRecord(request).then(result => result.data);
    // }

    saveGTaskPlans(request, hideLoadPanel) {
        return this.dataService.saveGTaskPlans(request, hideLoadPanel).then(result => result.data);
    }

    completeOrReopenTasks(request) {
        return this.dataService.completeOrReopenTasks(request).then(result => result.data);
    }

    getGTaskPlanGridData(request) {
        return this.dataService.loadGTask(request).then(result => {
            $log.info('GTaskPlanGridData received', result);
            // for (let i = 0; i < result.data.taskPlanData.length; i++) {
            //     let taskPlan =  result.data.taskPlanData[i];
            //     //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
            //     // taskPlan.taskCompleteBool = (taskPlan.taskComplete == 'T' ? true : false);
            //     // taskPlan.taskCompleteOriginal = taskPlan.taskComplete;
            //     taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType, request);

            //     // taskPlan.inspectCompleteBool = (taskPlan.inspectComplete == 'T' ? true : false);
            //     // taskPlan.inspectCompleteOriginal = taskPlan.inspectComplete;
            //     taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType, request);
            // }
            return result.data;
        });
    }

    getTaskPlanTemplate(request) {
        return this.dataService.getGTaskPlanTemplates(request).then(result => result.data);
    }

    validateAssignToDataForDm(request) {
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    getDmTaskCodeList(request) {
        return this.dataService.getDmTaskCodeList(request).then(result => result.data);
    }

    isTaskCompleteEditable(taskPlanType, request) {
        if (request.dmStatus.toLowerCase() == 'wa' || request.dmStatus.toLowerCase() == 'wr') {//&& request.dmPwadmin.allowMarkTaskComplete == 'T') {
            return false;
            // switch (taskPlanType.toLowerCase()) {
            // case 't':
            //     return true;
            // case 'i':
            //     return false;
            // case 'b':
            //     return true;
            // default:
            //     $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
            //     return false;
            // }
        } else {
            return false;
        }
    }
    isInspectionCompleteEditable(taskPlanType, request) {
        if (request.dmStatus.toLowerCase() == 'wa' || request.dmStatus.toLowerCase() == 'wr') { //&& request.dmPwadmin.allowMarkInspectionComplete == 'T'){// || request.dmStatus.toLowerCase() === 'wcl') {
            return false;
            // switch (taskPlanType.toLowerCase()) {
            // case 't':
            //     return false;
            // case 'i':
            //     return true;
            // case 'b':
            //     return true;
            // default:
            //     $log.error('isInspectionCompleteEditable - invalid case: ', taskPlanType);
            //     return false;
            // }
        } else {
            return false;
        }
    }

    getTaskPlanGridColumns(lang, self) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment":   'center',
                "dataField":   'taskDesc',
                "caption":     lang.TASK_CODE_DESC,
                "allowEditng": false,
                "cssClass":    'readonly'
                // allowEditing: (self.dmPwadmin.allowEditDescTaskPlanTemp == 'T') ? true : false,
                // cssClass: (self.dmPwadmin.allowEditDescTaskPlanTemp == 'F') ? 'readonly':''
            },
            {
                "alignment":          'center',
                "dataField":          'header',
                "caption":            lang.HEADER,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.header == 'T') ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE,
                "sortOrder": 'asc'
            },
            // {
            //     alignment: 'center',
            //     dataField: 'ncLetter',
            //     caption: lang.NC_LETTER,
            //     cellTemplate: function (container, options) {
            //         container.addClass('tip-blue-background');
            //         container[0].innerText = options.data.dmLetter? options.data.dmLetter : "Z";
            //     },
            //     // cssClass: (self.dmType.consolidateTaskPlan == 'T')? '':'readonly',
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'taskComplete',
            //     caption: lang.TASK_COMPLETE,
            //     dataType: 'boolean',
            //     calculateCellValue: function (data) {
            //         let cellvalue = (data.taskComplete == "T" || data.taskComplete == true)? true: false;
            //         return cellvalue;
            //     }
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'inspectComplete',
            //     caption: lang.INSP_COMPLETE,
            //     dataType: 'boolean',
            //     calculateCellValue: function (data) {
            //         let cellvalue = (data.inspectComplete == 'T' || data.inspectComplete == true) ? true: false;
            //         return cellvalue;
            //     }
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'skillLevel',
            //     caption: lang.SKILL_LEVEL,
            //     allowEditing: false,
            //     cssClass: 'readonly'

            // },
            {
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang.ASSIGNED_TO,
                "allowEditing": true,
            },
            // {
            //     alignment: 'center',
            //     dataField: 'dateCompleted',
            //     caption: lang.DATE_COMPLETED,
            //     dataType: "date",
            //     allowEditing: false,
            //     cssClass: 'readonly'
            // },
            {
                "alignment":    'center',
                "dataField":    'dateActionDue',
                "caption":      lang.DATE_ACTION_DUE,
                "dataType":     "date",
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'dateExtended',
                "caption":      lang.DATE_EXTENDED,
                "dataType":     "date",
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'extendedBy',
                "caption":      lang.EXTENDED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateVerified',
                "caption":      lang.DATE_COMPLETED,
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'verifiedBy',
                "caption":      lang.COMPLETED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_MODIFIED,
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.MODIFIED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            // {
            //     alignment: 'center',
            //     dataField: 'taskPlanType',
            //     caption: "Task Plan Type",
            //     allowEditing: false,
            //     cssClass: 'readonly'
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'inspectedBy',
            //     caption: lang.COMPLETED_BY
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'isResultTextRevisedBool',
            //     caption: lang.COMPLETED_BY,
            //     dataType: "boolean"
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'preventTaskPlanEditSeqBool',
            //     caption: lang.COMPLETED_BY,
            //     dataType: "boolean"
            // },
        ];
        return columns;
    }

    getDmTaskCodesGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.DESCRIPTION
            },
            // {
            //     alignment: 'center',
            //     dataField: 'skillLevel',
            //     caption: lang.APPLIES_TO_FRACAS
            // },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATES_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'gtaskPlanTemplateUpper.businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.TASK_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new dmTaskPlanService(dataService);
    }
}

dmTaskPlanService.factory.$inject = [ 'dataService' ];
export default dmTaskPlanService;
