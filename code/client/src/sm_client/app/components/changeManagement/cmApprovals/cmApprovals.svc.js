// LINT_TAG AA29D69FDF0063C7FE506FC3A49CF4F1D19B0EB63E7C41FBADA399821879B260
'use strict';

class CmApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemo(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    validateApprovedGrp(params) {
        return this.dataService.validateApprovedGrp(params).then(result => result.data);
    }

    getCmApprovalsList(params) {
        return this.dataService.getCmApprovalsList(params).then(result => result.data);
    }

    createOrUpdateCmApproval(param) {
        return this.dataService.createOrUpdateCmApproval(param).then(result => result.data);
    }

    saveCmApprovalList(params) {
        return this.dataService.saveCmApprovalList(params).then(result => result.data);
    }

    updateCmApprovalCommentsAndAttach(params) {
        return this.dataService.updateCmApprovalCommentsAndAttach(params).then(result => result.data);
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
                "caption":      lang.RESPONSIBLE_APPRO,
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

        ];
        return columns;
    }

    static factory(dataService) {
        return new CmApprovalsService(dataService);
    }
}

CmApprovalsService.factory.$inject = [ 'dataService' ];

export default CmApprovalsService;
