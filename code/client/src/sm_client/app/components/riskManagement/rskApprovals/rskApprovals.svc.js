// LINT_TAG B89EA5CBB0F34747683369B7BA8FD43BD63D23C97F874BA912D1ADA031812A61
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
                "caption":   lang.DATE_TIME_APPRO
            },
            {
                "alignment":    'center',
                "dataField":    'approvedby',
                "dataType":     'string',
                "caption":      lang.APPROVED_BY,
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
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "dataType":  'number',
                "caption":   lang.TASK_SEQUENCE,
                "sortOrder": 'asc',
                "visible":   false
            },

        ];
        return columns;
    }

    static factory(dataService) {
        return new rskApprovalsService(dataService);
    }
}

rskApprovalsService.factory.$inject = [ 'dataService' ];

export default rskApprovalsService;
