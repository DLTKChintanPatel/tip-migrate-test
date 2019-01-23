// LINT_TAG 723AD2BC888B2D5E97535101709742DC09263CB364FB0F0F952EDA0976D15A05
'use strict';
import $log from 'hlog';

class chApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCHApprovalsData(param) {
        return this.dataService.getCHApprovals(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    updateApprovalComment(request) {
        return this.dataService.updateCHApprovalComment(request).then(result => result.data);
    }

    sortApprovals(request){
        return this.dataService.sortChApprovals(request).then(result => result.data);
    }

    createOrUpdateChApproval(param){
        return this.dataService.createOrUpdateChApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param){
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

	processToNextChStatus(request){
        return this.dataService.processToNextChStatus(request).then(result => result.data);
    }

    getChRecord(request) {
        return this.dataService.getChRecord(request).then(result => result.data);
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
        return new chApprovalsService(dataService);
    }
}

chApprovalsService.factory.$inject = ['dataService'];
export default chApprovalsService;
