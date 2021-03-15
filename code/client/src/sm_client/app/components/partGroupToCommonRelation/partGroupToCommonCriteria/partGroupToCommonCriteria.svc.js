// LINT_TAG 99987886F36C51AA2D73A556172EFE2E41602C75059BB4E24FFA74A8042BA378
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
                "alignment": 'center',
                "dataField": 'criteriaCode',
                // "allowEditing": false,
                "caption":   lang.COMMON_CRITERIA_CODE,
                // "cellTemplate": (container, options) => {
                //     container.addClass('uppercase');
                //     container[0].innerText = options.data.criteriaCode ? options.data.criteriaCode.toUpperCase() : options.data.criteriaCode;
                // },
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly',
                "allowEditing": false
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
                "dataField":    'warehouse',
                "allowEditing": true,
                "caption":      lang.WAREHOUSE
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'originatingBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly',
                "allowEditing": false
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