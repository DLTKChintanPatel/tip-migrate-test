// LINT_TAG DDBE95FEE668A7656A0153E2210CD27ACFA14FC694C4DF52D4B2E734D9EDBA32
'use strict';
import $log from 'hlog';

class ProcessToCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getProcessToCommonCriteriaList ( params ) {
        return this.dataService.getIpProcessToCommonCriteriaList( params ).then( result => result.data );
    }

    getProcessToCommonCriteria ( params ) {
        return this.dataService.getIpProcessToCommonCriteria( params ).then( result => result.data );
    }

    saveOrUpdateProcessToCommonCriteria ( params ) {
        return this.dataService.saveOrUpdateIpProcessToCommonCriteria( params ).then( result => result.data );
    }

    saveMultipleProcessToCommonCriteria ( params ) {
        return this.dataService.saveMultipleIpProcessToCommonCriteria( params ).then( result => result.data );
    }

    deleteProcessToCommonCriteria ( params ) {
        return this.dataService.deleteIpProcessToCommonCriteria( params ).then ( result => result.data );
    }

    getCriteriaGridColumns (lang, isReadOnly) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'criteriaCode',
                "caption":   lang.COMMON_CRITERIA_CODE,
                // "cellTemplate":   ( container, options ) => { // NOT WORKING, when you click edit you completely lose the button to open the findform
                //     if ( options.data.criteriaCode ) {
                //         container.append( `${options.data.criteriaCode} ` );
                //         container.append( $compile( `<i class="fa fa-ellipsis-v cell-findform" ng-click="vm.openCriteriaFindForm(${options.rowIndex})"></i>` )( $scope ) );
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION,
                "cssClass":  'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang.DISPLAY_ORDER,
                "allowEditing": isReadOnly ? false : true
            },
            {
                "alignment":    'center',
                "dataField":    'warehouse',
                "caption":      lang.WAREHOUSE,
                "allowEditing": isReadOnly ? false : true
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'originatingBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
                "cssClass":  'readonly'
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new ProcessToCommonCriteriaService( dataService );
    }
}

ProcessToCommonCriteriaService.factory.$inject = [ 'dataService' ];
export default ProcessToCommonCriteriaService;