// LINT_TAG 3B23B19235566DB37F73634E201B107D7D5640355A59BE57F44EF900CD22A770
'use strict';
import $log from 'hlog';

class optionsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getGridAgentWipOperationColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'InvOrg',
                "caption":   lang.INV_ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'WIPOperation',
                "dataType":  'number',
                "caption":   lang.WIP_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'WIPTransType',
                "caption":   lang.TRANSACTION_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'SNAssignOperation',
                "caption":   lang.SN_ASSIGN_OPERATIONS
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new optionsService(dataService);
    }
}

optionsService.factory.$inject = [ 'dataService' ];
export default optionsService;