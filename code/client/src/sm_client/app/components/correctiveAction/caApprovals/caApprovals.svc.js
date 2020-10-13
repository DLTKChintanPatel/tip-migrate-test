// LINT_TAG D6343F61EE0EA93DEBD02EB78BB3874A797BDF1A3F3CD1E81E56101E371C439F
'use strict';
import $log from 'hlog';

class caApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCAApprovalsData(param) {
        return this.dataService.getCAApprovals(param).then(result => result.data);
    }

    markNotApplicable(param) {
        return this.dataService.createOrUpdateCaApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param) {
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    updateApprovalComment(request) {
        return this.dataService.updateCAApprovalComment(request).then(result => result.data);
    }

    sortApprovals(request) {
        return this.dataService.sortCaApprovals(request).then(result => result.data);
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
                // "dataType":  'boolean',
                // calculateCellValue: function (data) {
                //     let cellvalue = (data.approvalStatus == 'N/A') ? true : false;
                //     return cellvalue;
                // },
                // setCellValue: function (rowData, value) {
                //     var newValue = (value == true ? 'N/A' : null);
                //     this.defaultSetCellValue(rowData, newValue);
                // },
                // width: '10%'
            },
            {
                "alignment": 'center',
                "dataField": 'apprRejectReason',
                "dataType":  'string',
                "caption":   lang.APPROVAL_REJECTION_REASON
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
        return new caApprovalsService(dataService);
    }
}

caApprovalsService.factory.$inject = [ 'dataService' ];
export default caApprovalsService;
