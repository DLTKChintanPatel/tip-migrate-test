// LINT_TAG 2ADACD31E60CA73EF229CC53471E62D4552239501F6AED292EC0ACE125B011BD
'use strict';
import $log from 'hlog';

class gaApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGAApprovalsData(param) {
        return this.dataService.getGAApprovals(param).then(result => result.data);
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
        return this.dataService.sortCaApprovals(request).then(result => result.data);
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
                caption: lang.RESPONSIBLE_APPRO
            },
            {
                alignment: 'center',
                dataField: 'transactComplete',
                caption: lang.TRANSACT_COMPLETE
            },
            {
                alignment: 'center',
                dataField: 'approvedBy',
                caption: lang.TRANSACTED_BY,
                // cellTemplate: (container, options) => {
                //     if (options.data.approvedby) {
                //         container.append(`${options.data.approvedby} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownApprovedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                alignment: 'center',
                dataField: 'approvalStatus',
                caption: lang.APPROVAL_STATUS,
                // dataType: 'boolean',
                // calculateCellValue: function (data) {
                //     let cellvalue = (data.na == 'T') ? true : false;
                //     return cellvalue;
                // },
                // setCellValue: function (rowData, value) {
                //     var newValue = (value == true ? 'T' : 'F');
                //     this.defaultSetCellValue(rowData, newValue);
                // },
                // width: '10%'
            },
            // {
            //     alignment: 'center',
            //     dataField: 'asmntOrder',
            //     caption: lang.TASK_SEQUENCE,
            //     sortOrder: 'asc',
            //     visible: false
            // },

        ];
        return columns;
    }

      static factory(dataService) {
        return new caApprovalsService(dataService);
    }
}

gaApprovalsService.factory.$inject = ['dataService'];
export default gaApprovalsService;
