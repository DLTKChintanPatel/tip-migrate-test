// LINT_TAG D5963ACEE38E7B78079493AD2BEBFBE37E79FFCA1E689AD3A141AE543676AF64
'use strict';
import $log from 'hlog';
import KeyWordController from './../keyWord.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class KeyWordQueryController extends KeyWordController {
    constructor(keyWordQueryService, dataService, $state, keyworddomain, $stateParams, $q, $scope, $location, $timeout, keywordservice) {
        super('keyWordQuery', dataService, keyworddomain, keyWordQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.keyWordQueryService = keyWordQueryService;
        this.keyWordService = keywordservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = keyworddomain;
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
            "keyWord": this.domain.queryData.keyWord,
            "groupName": this.domain.queryData.groupName ? this.domain.queryData.groupName : "",
            "businessUnit": this.userData.businessUnit,
            "forceLoginidUse": this.domain.queryData.forceLoginidUse == true ? "T" : (this.domain.queryData.forceLoginidUse == false ? 'F' : this.domain.queryData.forceLoginidUse),
            "sendReminderEmail": this.domain.queryData.sendReminderEmail == true ? "T" : (this.domain.queryData.sendReminderEmail == false ? 'F' : this.domain.queryData.sendReminderEmail),
            "rstatus": this.domain.active == true ? "A" : "I"
        };
        this.keyWordQueryService.findKeyWord(params).then(data =>{
            $log.info("findKeyWord: ", data);
            if(data.message){
                this.warningMessage = this.getVariMessage(data.message);
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.groupList){
                    this.domain.keyWordGridData = data.groupList
                } else{
                    this.domain.keyWordGridData = []
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.keyword.keywordlist");
            }
        });
    }

    clear(){
        this.domain.active = true;
        this.domain.clearQueryData();
    }
  
}

export default keyWordQueryController;
