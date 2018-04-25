'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';

class SfeIPInspectController extends ShopFloorExecutionController{

    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor(name, dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout)   

        // this.dataService = dataService;
        // this.domain = shopfloorexecutiondomain;
        // this.vari = this.dataService.returnLanguage();
        // this.userData = this.dataService.getUser().getUserData();

        // this.sfeIPAccess = this.userData.menuAccessMap.IPfrmIpInspect4.accessType;
        // $log.info("sfeIPAccess: ", this.sfeIPAccess);
        
        this.$stateParams = $stateParams;
        $log.info("IPInspect Constructor for[",name,"]");

        this.newRec = {};

        // this.activate();
        var self = this;
        this.dataService.getIPTypeList().then( data => {
            $log.info("IPTypeList: ", data);
            if ( data.data.message ) {
                if ( self.vari[0][data.data.message] ) {
                    self.ipInspectMessage = self.vari[0][data.data.message];
                } else {
                    self.ipInspectMessage = data.data.message;
                }
                angular.element('#ipInspectWarn').modal('show');
            } else {
                self.ipTypes = data.data.types;
                let blank = {
                    "typeCode": '',
                    "typeDesc": " "
                }
                self.ipTypes.push(blank);
            }
        });

    }

    activate() {
        super.activate();
    }

    createIPInspect() {
        $log.info("createIPInspect");
        this.newRec.workOrder = this.domain.currentOperationInfo.woOperationStepRecord.workOrder;
        this.newRec.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
        this.newRec.stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
        this.newRec.stepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
        this.newRec.workCenter = this.domain.currentOperationInfo.woOperationStepRecord.workCenter;
        
        this.newRec.contract = this.domain.current.gridResults[this.domain.current.recordIndex].contract;
        this.newRec.partNumber = this.domain.current.gridResults[this.domain.current.recordIndex].partNumber;
        this.newRec.partDesc = this.domain.current.gridResults[this.domain.current.recordIndex].partDesc;
        this.newRec.factoryCode = this.domain.current.gridResults[this.domain.current.recordIndex].factoryCode;
        this.newRec.warehouse = this.domain.current.gridResults[this.domain.current.recordIndex].warehouse;
        this.newRec.project = this.domain.current.gridResults[this.domain.current.recordIndex].project;
        angular.element('#ipCreateModal').modal('show');
    }
}

export default SfeIPInspectController;
