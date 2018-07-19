'use strict';
class caTaskPlanService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    caTaskPlanGridData ( request ) {
        return this.dataService.getCaTaskPlans( request ).then( result => result.data );
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    saveTaskPlans ( request, hideLoadPanel ) {
        return this.dataService.saveTaskPlans( request, hideLoadPanel ).then( result => result.data );
    }

    getTaskPlanTemplate ( request ) {
        return this.dataService.getCaTaskPlanTemplate( request ).then( result => result.data );
    }

    validateAssignToData ( request ) {
        return this.dataService.validateAssignToData( request ).then( result => result.data );
    }

    getCaCodesGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang.CORRECTIVE_ACTION_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   lang.APPLIES_TO_FRACAS
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanTemplateUpper.businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang.CORRECTIVE_ACTION_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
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

    static factory ( dataService ) {
        return new caTaskPlanService( dataService );
    }
}

caTaskPlanService.factory.$inject = [ 'dataService' ];
export default caTaskPlanService;
