// LINT_TAG 3E41008E7D342E1C21231C19976EDED08736E9845D40C8D217AD4B218603B0B1
'use strict';
import $log from 'hlog';
import AssetStatusController from '../assetStatus.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class AssetStatusQueryController extends AssetStatusController {
    constructor(assetStatusQueryService, dataService, $state, AssetStatusDomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice) {
        super('assetStatusQueryService', dataService, AssetStatusDomain, assetStatusQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.assetStatusQueryService = assetStatusQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = AssetStatusDomain;
        this.domain.clear();
        this.warningMessage = ""
        this.initializeVariables();
        let self1= this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables(){
        this.segmentName = "";
        this.appliesToOperation = undefined;
        this.appliesToNc = undefined;
        this.appliesToRi = undefined;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery(){
        let params ={
            "assetStatus": this.domain.queryData.assetStatus,
            "groupName": this.domain.queryData.groupName ? this.domain.queryData.groupName : "",
            "businessUnit": this.userData.businessUnit,
            "forceLoginidUse": this.domain.queryData.forceLoginidUse == true ? "T" : (this.domain.queryData.forceLoginidUse == false ? 'F' : this.domain.queryData.forceLoginidUse),
            "sendReminderEmail": this.domain.queryData.sendReminderEmail == true ? "T" : (this.domain.queryData.sendReminderEmail == false ? 'F' : this.domain.queryData.sendReminderEmail),
            "rstatus": this.domain.active == true ? "A" : "I"
        };
        this.assetStatusQueryService.findAssetStatus(params).then(data =>{
            $log.info("findAssetStatus: ", data);
            if(data.message){
                this.warningMessage = this.getVariMessage(data.message);
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.groupList){
                    this.domain.assetstatusGridData = data.groupList
                } else{
                    this.domain.assetstatusGridData = []
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.assetstatus.assetstatusquery");
            }
        });
    }

    clear(){
        this.domain.active = true;
        this.domain.clearQueryData();
    }
  
}

export default AssetStatusQueryController;
