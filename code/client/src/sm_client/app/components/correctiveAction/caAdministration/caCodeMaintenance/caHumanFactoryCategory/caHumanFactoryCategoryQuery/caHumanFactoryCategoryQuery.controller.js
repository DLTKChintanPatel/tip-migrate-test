// LINT_TAG 85771238DBDCAD7F0299E1914A1824D8F95626C52994187B45549AE4DC217309
'use strict';
import $log from 'hlog';
import CAHumanFactoryCategoryController from './../caHumanFactoryCategory.controller';

class CAHumanFactoryCategoryQueryController extends CAHumanFactoryCategoryController {
    constructor(caHumanFactoryCategoryQueryService, dataService, $state, cahumanfactorycategorydomain, $stateParams, $q, $scope, $location, $timeout, cahumanfactorycategoryservice) {
        super('caHumanFactoryCategoryQuery', dataService, cahumanfactorycategorydomain, caHumanFactoryCategoryQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.caHumanFactoryCategoryQueryService = caHumanFactoryCategoryQueryService;
        this.caHumanFactoryCategoryService = cahumanfactorycategoryservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = cahumanfactorycategorydomain;
        this.domain.clear();
        this.warningMessage = "";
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

        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables() {
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery() {
        let params = {
            "humanFactorCategory":     this.domain.queryData.humanFactorCategory,
            "humanFactorCategoryDesc": this.domain.queryData.humanFactorCategoryDesc,
            "businessUnit":            this.userData.businessUnit,
            "RStatus":                 this.domain.active == true ? "A" : "I",
            "queryLbu":                this.domain.queryData.usingChildren
        };
        this.dataService.getCaHumanFactoryCategoryListByQuery(params).then(data =>{
            $log.info("getCaHumanFactoryCategoryListByQuery: ", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningModal").modal("show");
            } else {
                if (data.data.caHumanFactoryCategoryList) {
                    this.domain.caHumanFactoryCategoryGridData = data.data.caHumanFactoryCategoryList;
                } else {
                    this.domain.caHumanFactoryCategoryGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.cahumanfactorycategory.cahumanfactorycategorylist");
            }
        });
    }

    clear() {
        this.domain.active = true;
        this.domain.clearQueryData();
    }
}

export default CAHumanFactoryCategoryQueryController;
