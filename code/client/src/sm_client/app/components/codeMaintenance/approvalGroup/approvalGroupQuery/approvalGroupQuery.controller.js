// LINT_TAG D0BDF9E94D9779FCFEF2FAA99E6B3F36B60B4BB980AEED5CD3A4340064A88F14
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
        this.warningMessage = "";
        this.initializeVariables();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables() {
        this.segmentName = "";
        this.appliesToOperation = undefined;
        this.appliesToNc = undefined;
        this.appliesToRi = undefined;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.usingChildren = false;
    }

    performQuery() {
        let params = {
            "approvalGroup":     this.domain.queryData.approvalGroup,
            "groupName":         this.domain.queryData.groupName ? this.domain.queryData.groupName : "",
            "businessUnit":      this.userData.businessUnit,
            "forceLoginidUse":   this.domain.queryData.forceLoginidUse == true ? "T" : (this.domain.queryData.forceLoginidUse == false ? 'F' : this.domain.queryData.forceLoginidUse),
            "sendReminderEmail": this.domain.queryData.sendReminderEmail == true ? "T" : (this.domain.queryData.sendReminderEmail == false ? 'F' : this.domain.queryData.sendReminderEmail),
            "rstatus":           this.domain.active == true ? "A" : "I",
            "queryLbu":          this.domain.usingChildren
        };
        this.approvalGroupQueryService.findApprovalGroup(params).then(data =>{
            $log.info("findApprovalGroup: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element("#warningModal").modal("show");
            } else {
                if (data.groupList) {
                    this.domain.approvalGroupGridData = data.groupList;
                } else {
                    this.domain.approvalGroupGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.approvalgroup.approvalgrouplist");
            }
        });
    }

    clear() {
        this.domain.active = true;
        this.domain.usingChildren = false;
        this.domain.clearQueryData();
    }
}

export default ApprovalGroupQueryController;
