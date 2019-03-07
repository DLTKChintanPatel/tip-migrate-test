// LINT_TAG 96A37E838241BCE95FD96B4680057EF1526A46BA1576D0CB66753F29265E143
'use strict';
import $log from 'hlog';

class ncApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getNCApprovalsData(param) {
        return this.dataService.getNCApprovals(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    updateApprovalComment(request) {
        return this.dataService.updateNCApprovalComment(request).then(result => result.data);
    }

    sortApprovals(request){
        return this.dataService.sortNcApprovals(request).then(result => result.data);
    }

    createOrUpdateNcApproval(param){
        return this.dataService.createOrUpdateNcApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param){
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

	processToNextNcStatus(request){
        return this.dataService.processToNextNcStatus(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    getApprovalData(request){
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getNextStatusAssignTo(request){
        return this.dataService.getNextStatusAssignTo(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'presp',
                caption: lang.RESP_FOR_APPROVAL
            },
            {
                alignment: 'center',
                dataField: 'datetimeAppr',
                caption: lang.TRANSACTION_COMPLETED
            },
            {
                alignment: 'center',
                dataField: 'approvedby',
                caption: lang.TRANSACTED_BY,
            },
            {
                alignment: 'center',
                dataField: 'approvalStatus',
                caption: lang.APPROVAL_STATUS,
            },
            {
                alignment: 'center',
                dataField: 'markNoNaAppr',
                caption: lang.N_A_NOT_ALLOWED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.markNoNaAppr == 'T') ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            }
        ];
        return columns;
    }

    
    static factory(dataService) {
        return new ncApprovalsService(dataService);
    }
}

ncApprovalsService.factory.$inject = ['dataService'];
export default ncApprovalsService;
