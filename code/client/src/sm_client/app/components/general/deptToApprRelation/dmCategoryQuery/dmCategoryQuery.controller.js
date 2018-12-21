// LINT_TAG D574C1B4BB6715E9410D2AD85A19F2FFB8EE646A6E95483EEE1E0CC108365152
'use strict';
import $log from 'hlog';
import DMCategoryController from './../dmCategory.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class DMCategoryQueryController extends DMCategoryController {
    constructor(dmCategoryQueryService, dataService, $state, dmcategorydomain, $stateParams, $q, $scope, $location, $timeout, dmcategoryservice) {
        super('dmCategoryQuery', dataService, dmcategorydomain, dmCategoryQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.dmCategoryQueryService = dmCategoryQueryService;
        this.dmCategoryService = dmcategoryservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = dmcategorydomain;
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
            "dmCategory": this.domain.queryData.dmCategory,
            "groupName": this.domain.queryData.groupName ? this.domain.queryData.groupName : "",
            "businessUnit": this.userData.businessUnit,
            "forceLoginidUse": this.domain.queryData.forceLoginidUse == true ? "T" : (this.domain.queryData.forceLoginidUse == false ? 'F' : this.domain.queryData.forceLoginidUse),
            "sendReminderEmail": this.domain.queryData.sendReminderEmail == true ? "T" : (this.domain.queryData.sendReminderEmail == false ? 'F' : this.domain.queryData.sendReminderEmail),
            "rstatus": this.domain.active == true ? "A" : "I"
        };
        this.dmCategoryQueryService.findDMCategory(params).then(data =>{
            $log.info("findDMCategory: ", data);
            if(data.message){
                this.warningMessage = this.getVariMessage(data.message);
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.groupList){
                    this.domain.dmCategoryGridData = data.groupList
                } else{
                    this.domain.dmCategoryGridData = []
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.dmcategory.dmcategorylist");
            }
        });
    }

    clear(){
        this.domain.active = true;
        this.domain.clearQueryData();
    }
  
}

export default DMCategoryQueryController;
