// LINT_TAG D01FD2EE1060E5293E08DAF0E34092FF1AF0794A47991C1901B3FCE925FA5EC7
'use strict';
import $log from 'hlog';

class OperationToCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getOperationToCommonCriteria ( params ) {
        return this.dataService.getOperationToCommonCriteria( params ).then( result => result.data );
    }

    getOperationToCommonCriteriaList ( params ) {
        return this.dataService.getOperationToCommonCriteriaList( params ).then( result => result.data );
    }

    saveOrUpdateOperationToCommonCriteria ( params ) {
        return this.dataService.saveOrUpdateOperationToCommonCriteria( params ).then( result => result.data );
    }

    saveMultipleOperationToCommonCriteria ( params ) {
        return this.dataService.saveMultipleOperationToCommonCriteria( params ).then( result => result.data );
    }

    deleteOperationToCommonCriteria ( params ) {
        return this.dataService.deleteOperationToCommonCriteria( params ).then( result => result.data );
    }

    getCriteriaGridColumns ( lang ) {
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'criteriaCode',
                "allowEditing":  false,
                "caption":       lang.COMMON_CRITERIA_CODE,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
                /*cellTemplate = (container, options) => {
                    if (options.data.criteriaCode) {
                        container.append(`${options.data.criteriaCode} `);
                    } else {
                        container.append(`${""} `);
                    }
                   container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCriteriaForm(true)"></i>`)(self.$scope));

                },
                validationRules = [
                    {
                        type: "required",
                        message: self.vari[0].ENTER_VALID_CRITERIA_CODE
                    },
                ]*/
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            //{
            //    "alignment": 'center',
            //    "dataField": 'warehouse',
            //    "caption":   lang.WAREHOUSE,
            //    "customizeText": (e) => e.value ? e.value.toUpperCase() : null
            //},
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'originatingBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new OperationToCommonCriteriaService( dataService );
    }
}

OperationToCommonCriteriaService.factory.$inject = [ 'dataService' ];
export default OperationToCommonCriteriaService;