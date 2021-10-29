// LINT_TAG FEF9AF05761617D6922314A9D21FA392EE3520B6C2F20096EF65A7A2EBDF2509
'use strict';

class rskApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemo(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    validateApprovedGrp(params) {
        return this.dataService.validateApprovedGrp(params).then(result => result.data);
    }

    getRskApprovalsList(params) {
        return this.dataService.getRskApprovalsList(params).then(result => result.data);
    }

    createOrUpdateRskApproval(param) {
        return this.dataService.createOrUpdateRskApproval(param).then(result => result.data);
    }

    updateRskApprovalCommentsAndAttach(params) {
        return this.dataService.updateRskApprovalCommentsAndAttach(params).then(result => result.data);
    }

    saveRskApprovalList(params) {
        return this.dataService.saveRskApprovalList(params).then(result => result.data);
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
                "caption":   lang.TRANSACTION_COMPLETED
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
        return new rskApprovalsService(dataService);
    }
}

rskApprovalsService.factory.$inject = [ 'dataService' ];

export default rskApprovalsService;
