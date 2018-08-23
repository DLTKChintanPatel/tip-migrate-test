// LINT_TAG 39083638CFFB4F1290E7A1F8ACCADA5E022593AEF492D7A0E0CA3257A45EABFC
'use strict';
import $log from 'hlog';

class OperationToCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIpCommToCommonCriteria ( params ) {
        return this.dataService.getIpCommToCommonCriteria( params ).then( result => result.data );
    }

    getIpCommodityToCommonCriteriaList ( params ) {
        return this.dataService.getIpCommodityToCommonCriteriaList( params ).then( result => result.data );
    }

    saveOrUpdateIpCommToCommonCriteria ( params ) {
        return this.dataService.saveOrUpdateIpCommToCommonCriteria( params ).then( result => result.data );
    }

    saveMultipleIpCommToCommonCriteria ( params ) {
        return this.dataService.saveMultipleIpCommToCommonCriteria( params ).then( result => result.data );
    }

    deleteIpCommToCommonCriteria ( params ) {
        return this.dataService.deleteIpCommToCommonCriteria( params ).then( result => result.data );
    }

    getCriteriaGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'critCode',
                "allowEditing": false,
                "caption":      lang.SPECIFIC_CRIT_CODE,
                "cssClass": "uppercase"
                //"editCellTemplate": ( container, options ) => {
                 //   $($compile(`<i class="fa fa-ellipsis-v" ng-click="vm.openCommonCriteriaForm(true)"></i>`)($scope)).appendTo(container); 
                //}
                // cellTemplate: (container, options) => {
                //     container.append(`${options.data.critCode} `);
                //     // container.append($compile(`<input type="text" ng-model="options.data.critCode">`)($scope))
                //     container.append($compile(`<i class="glyphicon glyphicon-search" ng-click="vm.openCommonCriteriaForm(true)"></i>`)($scope));
                // }
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "allowEditing": true,
                "caption":      lang.DISPLAY_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "allowEditing": true,
                "caption":      lang.OPERATION_CODE,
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