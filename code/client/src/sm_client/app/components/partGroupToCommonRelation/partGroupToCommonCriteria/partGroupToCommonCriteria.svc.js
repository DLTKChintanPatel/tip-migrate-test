// LINT_TAG 9806D3987A11C2EDA788C6719CE09A7B67E9ABB2C2E6AB8ED8650205AA30F225
'use strict';
import $log from 'hlog';

class PartGroupToCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPartGroupToCommonCriteriaList ( params ) {
        return this.dataService.getPartGroupToCommonCriteriaList( params ).then( result => result.data );
    }

    getPartGroupToCommonCriteria ( params ) {
        return this.dataService.getPartGroupToCommonCriteria( params ).then( result => result.data );
    }

    saveOrUpdatePartGroupToCommonCriteria ( params ) {
        return this.dataService.saveOrUpdatePartGroupToCommonCriteria( params ).then( result => result.data );
    }

    saveMultiplePartGroupToCommonCriteria  ( params ) {
        return this.dataService.saveMultiplePartGroupToCommonCriteria( params ).then( result => result.data );
    }

    deletePartGroupToCommonCriteria ( params ) {
        return this.dataService.deletePartGroupToCommonCriteria( params ).then (result => result.data );
    }

    getCriteriaGridColumns ( lang ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'criteriaCode',
                "allowEditing": false,
                "caption":      lang.SPECIFIC_CRIT_CODE,
                cellTemplate: function (container, options) {
                    container.addClass('uppercase');
                    container[0].innerText = options.data.criteriaCode ? options.data.criteriaCode.toUpperCase() : options.data.criteriaCode;
            },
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
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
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
                "dataType" : 'date',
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
        return new PartGroupToCommonCriteriaService( dataService );
    }
}

PartGroupToCommonCriteriaService.factory.$inject = [ 'dataService' ];
export default PartGroupToCommonCriteriaService;