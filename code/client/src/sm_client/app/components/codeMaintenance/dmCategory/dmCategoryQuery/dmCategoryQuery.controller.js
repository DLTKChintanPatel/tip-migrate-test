// LINT_TAG 84E8BB4510E2C88C856B4A2A948D1D11F271508DD1093CDF44A6D5A826A2A978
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
            //"groupName": this.domain.queryData.groupName ? this.domain.queryData.groupName : "",
            "dmCategoryDesc": this.domain.queryData.dmCategoryDesc,
            "businessUnit": this.userData.businessUnit,
            "appliesToDmViewer": "",
            //"forceLoginidUse": this.domain.queryData.forceLoginidUse == true ? "T" : (this.domain.queryData.forceLoginidUse == false ? 'F' : this.domain.queryData.forceLoginidUse),
            //"sendReminderEmail": this.domain.queryData.sendReminderEmail == true ? "T" : (this.domain.queryData.sendReminderEmail == false ? 'F' : this.domain.queryData.sendReminderEmail),
            "rstatus": this.domain.active == true ? "A" : "I"
        };
        this.dataService.getDmCategoryList(params).then(data =>{ 

            $log.info("getDmCategoryList: ", data);
            if(data.message){
                this.warningMessage = this.getVariMessage(data.message);
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.data.dmCategoryList){
                    this.domain.dmCategoryGridData = data.data.dmCategoryList;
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
