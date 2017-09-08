'use strict';
import $log from 'hlog';

class ncTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // caTaskPlanGridData(request) {
    //     return this.dataService.getCaTaskPlans(request).then(result => result.data);
    // }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveNcTaskPlans(request, hideLoadPanel) {
        return this.dataService.saveNcTaskPlans(request, hideLoadPanel).then(result => result.data);
    }

    ncTaskPlanGridData(request){
        return this.dataService.nonconformanceTaskLoad(request).then(result => result.data);
    }

    getTaskPlanTemplate(request) {
        return this.dataService.getNcTaskPlanTemplate(request).then(result => result.data);
    }

    getTaskPlanGridColumns(lang, self){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'taskCode',
                caption: lang.CATEGORY_CODE,
                allowEditing: false,
                cssClass: 'readonly'
            }, 
            {
                alignment: 'center',
                dataField: 'taskDesc',
                caption: lang.CATEGORY_CODE_DESC,
                allowEditing: false,
                cssClass: 'readonly'
            }, 
            {
                alignment: 'center',
                dataField: 'taskSequence',
                caption: lang.TASK_SEQUENCE,
                allowEditing: self.ncPwadmin.allowTaskPlanSequence === 'T'? true:false,
                sortOrder: 'asc'
            }, 
            {
                alignment: 'center',
                dataField: 'ncLetter',
                caption: lang.NC_LETTER,
                cssClass: self.ncType.consolidateTaskPlan === 'T'? '':'readonly',
                allowEditing: self.ncType.consolidateTaskPlan === 'T'? true:false
            }, 
            {            
                alignment: 'center',
                dataField: 'assignTo',
                caption: lang.ASSIGNED_TO
            },
            {            
                alignment: 'center',
                dataField: 'dateActionDue',
                caption: lang.DATE_ACTION_DUE,
                dataType: "date"
            },
            {            
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_ACTION_DUE,
                dataType: "date"
            },
            // {
            //     alignment: 'center',
            //     dataField: 'taskSequence',
            //     caption: lang.TASK_SEQUENCE,
            //     allowEditing: self.caPwadmin.allowTaskPlanSequence === 'T'? true:false,
            //     sortOrder: 'asc'
            // }, 
            // {
            //     alignment: 'center',
            //     dataField: 'taskCompleteBool',
            //     caption: lang.CORRECT_OR_PREVENT,
            //     dataType: 'boolean'
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'inspectCompleteBool',
            //     caption: lang.CORRECT_OR_PREVENT,
            //     dataType: 'boolean'
            // },

            // // {            
            // //     alignment: 'center',
            // //     dataField: 'daysRequired',
            // //     caption: lang.DAYS_REQUIRED,
            // //     cssClass: self.caDomainData.caTypes.calcWflDueWithDefFlwDays === 'F'? '' : 'readonly',
            // //     allowEditing: self.caDomainData.caTypes.calcWflDueWithDefFlwDays === 'F'? true:false
            // // },

            // {            
            //     alignment: 'center',
            //     dataField: 'dateExtended',
            //     caption: lang.DATE_EXTENDED,
            //     dataType: "date"
            // },
            // {            
            //     alignment: 'center',
            //     dataField: 'extendedBy',
            //     caption: lang.DATE_EXTENDED,
            // },
            // {            
            //     alignment: 'center',
            //     dataField: 'skillLevel',
            //     caption: lang.ASSIGNED_TO
            // },
            // {            
            //     alignment: 'center',
            //     dataField: 'dateCompleted',
            //     caption: lang.DATE_COMPLETED
            // },
            // {            
            //     alignment: 'center',
            //     dataField: 'completedBy',
            //     caption: lang.COMPLETED_BY
            // },
            // {            
            //     alignment: 'center',
            //     dataField: 'dateInspected',
            //     caption: lang.COMPLETED_BY,
            //     dataType: "date"
            // },
            // {            
            //     alignment: 'center',
            //     dataField: 'inspectedBy',
            //     caption: lang.COMPLETED_BY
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
    
    getNcTaskCodesGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'taskCode',
                caption: lang.CORRECTIVE_ACTION_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'taskDesc',
                caption: lang.CORRECTIVE_ACTION_CODE_DESC
            }, 
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.APPLIES_TO_FRACAS
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            } 
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'ncTaskPlanTemplateUpper.templateName',
                caption: lang.TASK_PLAN_TEMPLATE_NAME
            }, 
            {
                alignment: 'center',
                dataField: 'ncTaskPlanTemplateUpper.templateDesc',
                caption: lang.TASK_PLAN_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'ncTaskPlanTemplateUpper.businessUnit',
                caption: lang.BUSINESS_UNIT
            } 
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'taskCode',
                caption: lang.CORRECTIVE_ACTION_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'taskDesc',
                caption: lang.CORRECTIVE_ACTION_CODE_DESC
            },
            {
                alignment: 'center',
                dataField: 'taskSequence',
                caption: lang.TASK_SEQUENCE
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.TASK_SEQUENCE
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.TASK_SEQUENCE
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            } 
        ];
        return columns;
    }

    static factory(dataService) {
        return new ncTaskPlanService(dataService);
    }
}

ncTaskPlanService.factory.$inject = ['dataService'];
export default ncTaskPlanService;
