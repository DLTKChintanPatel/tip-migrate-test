// LINT_TAG 36FC28E2D4438B7C173976AF9A4588367F9C365ADB9BFFE2A1CED7850BFECD71
'use strict';

class fmeApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemo(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    validateApprovedGrp(params) {
        return this.dataService.validateApprovedGrp(params).then(result => result.data);
    }

    getFmeApprovalsList(params) {
        return this.dataService.getFmeApprovalsList(params).then(result => result.data);
    }

    createOrUpdateFmeApproval(param) {
        return this.dataService.createOrUpdateFmeApproval(param).then(result => result.data);
    }

    updateFmeApprovalCommentsAndAttach(params) {
        return this.dataService.updateFmeApprovalCommentsAndAttach(params).then(result => result.data);
    }

    saveApprovalList(params) {
        return this.dataService.saveApprovalList(params).then(result => result.data);
    }

    getApprovalsGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'string',
                "caption":   lang.REVISION,
                "sortOrder": "desc"
            },
            {
                "alignment":    'center',
                "dataField":    'presp',
                "dataType":     'string',
                "caption":      lang.RESPONSIBLE_FOR_APPROVAL,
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
                "dataType":  'date',
                "caption":   lang.TRANSACTION_COMPLETED,
            },
            {
                "alignment":    'center',
                "dataField":    'approvedby',
                "dataType":     'string',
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
                "dataType":  'string',
                "caption":   lang.APPROVAL_STATUS,
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'asmntOrder',
            //     "dataType":  'number',
            //     "caption":   lang.TASK_SEQUENCE,
            //     "sortOrder": 'asc',
            //     "visible":   false
            // },
        ];
        return columns;
    }

    static factory(dataService) {
        return new fmeApprovalsService(dataService);
    }
}

fmeApprovalsService.factory.$inject = [ 'dataService' ];

export default fmeApprovalsService;
