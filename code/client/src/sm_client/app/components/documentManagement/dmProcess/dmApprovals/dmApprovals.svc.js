// LINT_TAG 914E853B607CA2786E7FF1D688067994826EB358D40283DE24B1309206AEA9F6
'use strict';
import $log from 'hlog';

class dmApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    validateApprovedGrp(param) {
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "dataType":  'string',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'presp',
                "dataType":  'string',
                "caption":   lang.RESP_FOR_APPROVAL
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'datetime',
                "caption":   lang.TRANSACTION_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "dataType":  'string',
                "caption":   lang.TRANSACTED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "dataType":  'string',
                "caption":   lang.APPROVAL_STATUS,
            },

        ];
        return columns;
    }

    static factory(dataService) {
        return new dmApprovalsService(dataService);
    }
}

dmApprovalsService.factory.$inject = [ 'dataService' ];
export default dmApprovalsService;
