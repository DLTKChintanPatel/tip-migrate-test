// LINT_TAG 7AFF8AFF6CEEACB95CAC74A1179ECC70B281A71B763FAE4FE6E9640D56CF15DB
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
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'presp',
                "caption":   lang.RESPONSIBLE_APPRO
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
                "dataField": 'asmntOrder',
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
