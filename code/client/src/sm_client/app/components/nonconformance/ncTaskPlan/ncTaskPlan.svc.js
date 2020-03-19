// LINT_TAG 251D0DF1E1352088C6304EDADD87B24B9A5F83679D3CF0E034E60CC95670254D
'use strict';
import $log from 'hlog';

class ncTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;
        this.memoTextCache = {};
    }

    validateApprovedGrp(param) {
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    // caTaskPlanGridData(request) {
    //     return this.dataService.getCaTaskPlans(request).then(result => result.data);
    // }

    getMemoText(request) {
        let d = $.Deferred();
        let key = JSON.stringify(request);
        if (this.memoTextCache[key]) {
            d.resolve(this.memoTextCache[key]);
        } else {
            this.dataService.getMemo(request).then(result => {
                this.memoTextCache[key] = result.data;
                d.resolve(result.data);
            });
        }
        return d.promise();
    }

    getNcData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "loginId":        userData.loginId,
            "businessUnit":   userData.businessUnit,
            "ncsn":           data.ncsn,
            "ncnumber":       data.ncNumber,
            "securityGroups": userData.securityGroups,
            "siteCode":       userData.restrictSupplierSite,
            "supplierNumber": userData.restrictSupplier
        };
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    saveNcTaskPlans(request, hideLoadPanel) {
        return this.dataService.saveNcTaskPlans(request, hideLoadPanel).then(result => {
            for (let i = 0; i < result.data.ncTaskPlans.length; i++) {
                let taskPlan =  result.data.ncTaskPlans[i];
                //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
                // taskPlan.taskCompleteBool = (taskPlan.taskComplete == 'T' ? true : false);
                // taskPlan.taskCompleteOriginal = taskPlan.taskComplete;
                taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType, request);

                // taskPlan.inspectCompleteBool = (taskPlan.inspectComplete == 'T' ? true : false);
                // taskPlan.inspectCompleteOriginal = taskPlan.inspectComplete;
                taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType, request);
            }
            return result.data;
        });
    }

    ncTaskPlanGridData(request) {
        return this.dataService.nonconformanceTaskLoad(request).then(result => {
            $log.info('ncTaskPlanGridData received', result);
            for (let i = 0; i < result.data.taskPlanData.length; i++) {
                let taskPlan =  result.data.taskPlanData[i];
                //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
                // taskPlan.taskCompleteBool = (taskPlan.taskComplete == 'T' ? true : false);
                // taskPlan.taskCompleteOriginal = taskPlan.taskComplete;
                taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType, request);

                // taskPlan.inspectCompleteBool = (taskPlan.inspectComplete == 'T' ? true : false);
                // taskPlan.inspectCompleteOriginal = taskPlan.inspectComplete;
                taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType, request);
            }
            return result.data;
        });
    }

    getTaskPlanTemplate(request) {
        return this.dataService.getNcTaskPlanTemplate(request).then(result => result.data);
    }

    validateAssignToDataForNc(request) {
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    isTaskCompleteEditable(taskPlanType, request) {
        if ( (request.ncStatus.toLowerCase() == 'wpd' || request.ncStatus.toLowerCase() == 'wd' || request.ncStatus.toLowerCase() == 'wcl') ) {//&& request.ncPwadmin.allowMarkTaskComplete == 'T') {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
    }
    isInspectionCompleteEditable(taskPlanType, request) {
        if ((request.ncStatus.toLowerCase() == 'wpd' || request.ncStatus.toLowerCase() == 'wd' || request.ncStatus.toLowerCase() === 'wcl') ) { //&& request.ncPwadmin.allowMarkInspectionComplete == 'T'){// || request.ncStatus.toLowerCase() === 'wcl') {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return false;
                case 'i':
                    return true;
                case 'b':
                    return true;
                default:
                    $log.error('isInspectionCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
    }

    getTaskPlanGridColumns(lang, self) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'taskCode',
                "caption":      lang.TASK_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'taskDesc',
                "caption":      lang.TASK_CODE_DESC,
                "allowEditing": (self.ncPwadmin.allowEditDescTaskPlanTemp == 'T') ? true : false,
                "cssClass":     (self.ncPwadmin.allowEditDescTaskPlanTemp == 'F') ? 'readonly' : ''
            },
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "caption":      lang.TASK_SEQUENCE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "sortOrder":    'asc',
            },
            {
                "alignment":    'center',
                "dataField":    'ncLetter',
                "caption":      lang.NC_LETTER,
                "cellTemplate": function (container, options) {
                    container.addClass('tip-blue-background');
                    container[0].innerText = options.data.ncLetter ? options.data.ncLetter : "Z";
                },
                // cssClass: (self.ncType.consolidateTaskPlan == 'T')? '':'readonly',
            },
            {
                "alignment":          'center',
                "dataField":          'taskComplete',
                "caption":            lang.TASK_COMPLETE,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.taskComplete == "T" || data.taskComplete == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'inspectComplete',
                "caption":            lang.INSP_COMPLETE,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.inspectComplete == 'T' || data.inspectComplete == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel',
                "caption":      lang.SKILL_LEVEL,
                "allowEditing": false,
                "cssClass":     'readonly'

            },
            {
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang.ASSIGNED_TO,
                "allowEditing": self.domain.pwAdmin.allowEditAssignedTo == "T",
            },
            {
                "alignment":    'center',
                "dataField":    'dateCompleted',
                "caption":      lang.DATE_COMPLETED,
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateInspected',
                "caption":      lang.DATE_INSPECTED,
                "dataType":     "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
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
                "dataField":    'completedBy',
                "caption":      lang.COMPLETED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'inspectedBy',
                "caption":      lang.INSPECTED_BY,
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
            {
                "alignment":    'center',
                "dataField":    'taskPlanType',
                "caption":      "Task Plan Type",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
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
                "dataField":    'nextEscDate',
                "caption":      lang.NEXT_ESC_DATE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang.LAST_ESC_LOGINID,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'isTaskPlanTextRevised',
                "caption":            lang.IS_TASK_PLAN_TEXT_REVISED,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isTaskPlanTextRevised == "T" || data.isTaskPlanTextRevised == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'isResultTextRevised',
                "caption":            lang.IS_RESULT_TEXT_REVISED,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isResultTextRevised == "T" || data.isResultTextRevised == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'preventPriorTaskEditSeq',
                "caption":      lang.PREVENT_PRIOR_TASK_EDIT_SEQ,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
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

    getNcTaskCodesGridColumns(lang) {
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
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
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
                "dataField": 'ncTaskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATES_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.businessUnit',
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
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'taskSquence',
                "caption":   lang.TASK_SEQUENCE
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
        return new ncTaskPlanService(dataService);
    }
}

ncTaskPlanService.factory.$inject = [ 'dataService' ];
export default ncTaskPlanService;
