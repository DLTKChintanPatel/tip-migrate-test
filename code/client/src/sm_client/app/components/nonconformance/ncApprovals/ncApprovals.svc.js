// LINT_TAG B88A594C2B8A24CFD04A896382D485826B5B7ECD780E7CAE6246DFD53763FC75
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

    sortApprovals(request) {
        return this.dataService.sortNcApprovals(request).then(result => result.data);
    }

    createOrUpdateNcApproval(param) {
        return this.dataService.createOrUpdateNcApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param) {
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    processToNextNcStatus(request) {
        return this.dataService.processToNextNcStatus(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    getApprovalData(request) {
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getNextStatusAssignTo(request) {
        return this.dataService.getNextStatusAssignTo(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'presp',
                "caption":      lang.RESP_FOR_APPROVAL,
                "cellTemplate": (container, options) => {
                    if (options.data.presp) {
                        container.append(`${options.data.presp} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRespFor(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "caption":   lang.TRANSACTION_COMPLETED
            },
            {
                "alignment":    'center',
                "dataField":    'approvedby',
                "caption":      lang.TRANSACTED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.approvedby) {
                        container.append(`${options.data.approvedby} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownApprovedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "caption":   lang.APPROVAL_STATUS,
            },
            {
                "alignment":          'center',
                "dataField":          'markNoNaAppr',
                "caption":            lang.N_A_NOT_ALLOWED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.markNoNaAppr == 'T') ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            }
        ];
        return columns;
    }

    getLoginIdGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    static factory(dataService) {
        return new ncApprovalsService(dataService);
    }
}

ncApprovalsService.factory.$inject = [ 'dataService' ];
export default ncApprovalsService;
