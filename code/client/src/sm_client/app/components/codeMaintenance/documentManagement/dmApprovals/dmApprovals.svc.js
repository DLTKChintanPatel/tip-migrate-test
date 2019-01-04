'use strict';
import $log from 'hlog';

class dmApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getDmApprovalsData(param) {
        return this.dataService.getDmApprovals(param).then(result => result.data);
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
        return this.dataService.sortDmApprovals(request).then(result => result.data);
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
                caption: lang.RESPONSIBLE_APPRO,
                cellTemplate: (container, options) => {
                    if (options.data.approvedby) {
                        container.append(`${options.data.approvedby} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownApprovedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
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
                cellTemplate: (container, options) => {
                    if (options.data.approvedby) {
                        container.append(`${options.data.approvedby} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownApprovedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            
            {
                alignment: 'center',
                dataField: 'asmntOrder',
                caption: lang.APPROVAL_STATUS,
            },

        ];
        return columns;
    }

      static factory(dataService) {
        return new dmApprovalsService(dataService);
    }
}

dmApprovalsService.factory.$inject = ['dataService'];
export default dmApprovalsService;
