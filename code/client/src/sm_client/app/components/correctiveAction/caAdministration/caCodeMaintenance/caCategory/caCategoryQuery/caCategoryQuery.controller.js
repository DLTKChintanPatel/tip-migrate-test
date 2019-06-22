// LINT_TAG 8C549DCC3420C69BCF03638139AED8C955FC1962C2649BD9247B8CE652A7862E
'use strict';
import $log from 'hlog';
import CACategoryController from './../caCategory.controller';

class CACategoryQueryController extends CACategoryController {
    constructor(caCategoryQueryService, dataService, $state, cacategorydomain, $stateParams, $q, $scope, $location, $timeout, cacategoryservice) {
        super('caCategoryQuery', dataService, cacategorydomain, caCategoryQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.caCategoryQueryService = caCategoryQueryService;
        this.caCategoryService = cacategoryservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = cacategorydomain;
        this.domain.clear();
        this.warningMessage = ""
        this.initializeVariables();
        
        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self1= this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables(){
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery(){
        let params ={
            "caCategory": this.domain.queryData.caCategory,
            "caCategoryDesc": this.domain.queryData.caCategoryDesc,
            "businessUnit": this.userData.businessUnit,
            "RStatus": this.domain.active == true ? "A" : "I"
        };
        this.dataService.getCaCategoryListByQuery(params).then(data =>{

            $log.info("getCaCategoryListByQuery: ", data);
            if(data.data.message){
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.data.caCategoryList){
                    this.domain.caCategoryGridData = data.data.caCategoryList;
                } else{
                    this.domain.caCategoryGridData = []
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.cacategory.cacategorylist");
            }
        });
    }

    clear(){
        this.domain.active = true;
        this.domain.clearQueryData();
    }
  
}

export default CACategoryQueryController;
