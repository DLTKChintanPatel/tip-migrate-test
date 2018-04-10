'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCodeDetailsController extends OperationCodeController {
    constructor(operationCodeDetailsService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationCodeDetails', dataService, operationcodedomain,operationCodeDetailsService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.operationCodeDetailsService = operationCodeDetailsService;
        this.domain = operationcodedomain;
        this.warningMessage = ""
        this.qyeryButton = false;
        this.domain.firstLoad = false
        this.operationCodeAuditTrailListGridContainer = this.enums.OPERATION_CODE_AUDIT_TRAIL_CONTAINER
        this.operationCodeAuditTrailListGenericName = this.enums.OPERATION_CODE_AUDIT_TRAIL_GENERIC_NAME
        this.operationCodeAuditTrailListGridData = []
        let self1 = this
        $scope.$on('OPERATION_RECORD_CHANGED', function(event,arg){
            self1.initializeVariables();
        });
        this.initializeVariables();

    }

    initializeVariables(){
        this.operationMethodList ={
            "": this.vari[0].BLANK,
            "I": this.vari[0].IN_PROCESS_INSPECTION,
            "S": this.vari[0].SIMPLE_TEST_INSPECTION,
            "N": this.vari[0].NORMAL_MANUFACTURING,
        }
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {};
        this.dateModified = this.operationRecord.dateModified ? this.dateToFrmtDate(this.operationRecord.dateModified) : null;
    }

    openAuditTrailModal(){
        let params={
            businessUnit: this.operationRecord.businessUnit,
            operationCode: this.operationRecord.operationCode
        }
        this.operationCodeDetailsService.getOperationCodeAuditTrail(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#operationCodeDetailsWarningModal").modal("show")
            }
            else{
                angular.element("#operationCodeAuditTrailWarningModal").modal("show");
                this.operationCodeAuditTrailListGridConfig = this.listAuditTrailGetGridConfig(this)
                if(data.gOperationHistList){
                    this.operationCodeAuditTrailListGridData = data.gOperationHistList
                }
                else{
                    this.operationCodeAuditTrailListGridData = []
                }
            }
        })
    }

    listAuditTrailGetGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.operationCodeDetailsService.getAuditTrailListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            enabled: true
        }
        gridConfig['paging'] = {
            pageSize: 0
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
        }
        gridConfig['stateStoring'] = initGridStateStoring(self, self.operationCodeAuditTrailListGridContainer, self.operationCodeAuditTrailListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.operationCodeAuditTrailListGridContainer, self.operationCodeAuditTrailListGenericName, self.operationCodeAuditTrailListGridConfig, self.vari[0], self.qyeryButton);
        }
        return gridConfig;
    }


}

export default OperationCodeDetailsController;
