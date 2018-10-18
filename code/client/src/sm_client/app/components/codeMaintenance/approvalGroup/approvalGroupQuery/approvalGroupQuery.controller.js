// LINT_TAG 7B533BF9238FC39CE2BCE70E41A86D91AFA5B2791FF111E9D4B15D5340D33370
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './../approvalGroup.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ApprovalGroupQueryController extends ApprovalGroupController {
    constructor(approvalGroupQueryService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice) {
        super('approvalGroupQuery', dataService, approvalgroupdomain, approvalGroupQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.approvalGroupQueryService = approvalGroupQueryService;
        this.approvalGroupService = approvalgroupservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = approvalgroupdomain;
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
            approvalGroup: this.queryData.approvalGroup,
            groupName: this.queryData.groupName ? this.queryData.groupName : "",
            businessUnit: this.userData.businessUnit,
            forceLoginidUse: this.queryData.forceLoginidUse == true ? "T" : (this.queryData.forceLoginidUse == false ? 'F' : this.queryData.forceLoginidUse),
            sendReminderEmail: this.queryData.sendReminderEmail == true ? "T" : (this.queryData.sendReminderEmail == false ? 'F' : this.queryData.sendReminderEmail),
            rstatus: this.domain.active == true ? "A" : "I"
        };
        this.approvalGroupQueryService.findApprovalGroup(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.approvalGroupList){
                    this.domain.approvalGroupGridData = data.approvalGroupList
                }
                else{
                    this.domain.approvalGroupGridData = []
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.approvalgroup.approvalgrouplist");
            }
        })
    }

    clear(){
        this.domain.active = true;
        this.domain.clearQueryData();
    }
  
}

export default ApprovalGroupQueryController;
