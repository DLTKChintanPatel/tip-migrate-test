// LINT_TAG 4F2CC4F51804C9CC2652FA5D80B8E58D179574E3C4862E22F790092BA68DD614
'use strict';

class apqApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemo(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    validateApprovedGrp(params) {
        return this.dataService.validateApprovedGrp(params).then(result => result.data);
    }

    getApqApprovalsList(params) {
        return this.dataService.getApqApprovalsList(params).then(result => result.data);
    }

    createOrUpdateApqApproval(param) {
        return this.dataService.createOrUpdateApqApproval(param).then(result => result.data);
    }

    updateApqApprovalCommentsAndAttach(params) {
        return this.dataService.updateApqApprovalCommentsAndAttach(params).then(result => result.data);
    }

    saveApprovalList(params) {
        return this.dataService.saveApprovalList(params).then(result => result.data);
    }

    processToNextStatus(params) {
        return this.dataService.processToNextStatus(params).then(result => result.data);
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
        return new apqApprovalsService(dataService);
    }
}

apqApprovalsService.factory.$inject = [ 'dataService' ];

export default apqApprovalsService;
