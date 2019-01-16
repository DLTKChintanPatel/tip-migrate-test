// LINT_TAG 780285795374E7DA976BDBF6B128B879AAFA38DCFCAB51E75D0A22FFCB10C2A1
'use strict';
import $log from 'hlog';

class dmApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getDmApprovalsData(param) {
        return this.dataService.getDmApprovals(param).then(result => result.data);
    }

    markNotApplicable(param){
        return this.dataService.createOrUpdateCaApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param){
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    updateApprovalComment(request) {
        return this.dataService.updateCAApprovalComment(request).then(result => result.data);
    }

    sortApprovals(request){
        return this.dataService.sortDmApprovals(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'docRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'presp',
                caption: lang.RESPONSIBLE_APPRO
            },
            {
                alignment: 'center',
                dataField: 'datetimeAppr',
                caption: lang.TRANSACTION_COMPLETED
            },
            {
                alignment: 'center',
                dataField: 'approvedBy',
                caption: lang.TRANSACTED_BY,
            },
            {
                alignment: 'center',
                dataField: 'approvalStatus',
                caption: lang.APPROVAL_STATUS,
            },

        ];
        return columns;
    }

      static factory(dataService) {
        return new dmApprovalsService(dataService);
    }
}

dmApprovalsService.factory.$inject = ['dataService'];
export default dmApprovalsService;
