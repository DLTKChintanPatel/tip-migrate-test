// LINT_TAG D33A344785631F86A3054FBB24356D6E97143455B1D10FDA31B56E0E0F448C80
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

    sortApprovals(request){
        return this.dataService.sortNcApprovals(request).then(result => result.data);
    }

    createOrUpdateNcApproval(param){
        return this.dataService.createOrUpdateNcApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param){
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

	processToNextNcStatus(request){
        return this.dataService.processToNextNcStatus(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    getApprovalData(request){
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getNextStatusAssignTo(request){
        return this.dataService.getNextStatusAssignTo(request).then(result => result.data);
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
                dataField: 'datetimeAppr',
                caption: lang.DATE_TIME_APPRO
            },
            {
                alignment: 'center',
                dataField: 'approvedby',
                caption: lang.APPROVED_BY,
                cellTemplate: (container, options) => {
                    if(options.data.approvedby) {
                        container.append(`${options.data.approvedby} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownApprovedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: 'na',
                caption: lang.N_A,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.na == 'T') ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                alignment: 'center',
                dataField: 'markNoNaAppr',
                caption: lang.N_A_NOT_ALLOWED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.markNoNaAppr == 'T') ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                alignment: 'center',
                dataField: 'asmntOrder',
                caption: lang.TASK_SEQUENCE,
                sortOrder: 'asc',
                visible: false
            }
        ];
        return columns;
    }
    
    static factory(dataService) {
        return new ncApprovalsService(dataService);
    }
}

ncApprovalsService.factory.$inject = ['dataService'];
export default ncApprovalsService;
