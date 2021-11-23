// LINT_TAG 11DE81436D5B6A318ABA731D6AA2A04D2759762270D21AA78F3EA7E6D98ADBDA
'use strict';
import $log from 'hlog';
import EndUsePartModelController from '../endUsePartModel.controller';

class EndUsePartModelQueryController extends EndUsePartModelController {
    constructor(endUsePartModelQueryService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $location, $timeout, endUsePartModelService, messageDialogBoxService) {
        super("endUsePartModelQuery", endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.endUsePartModelQueryService = endUsePartModelQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.endUsePartModelService = endUsePartModelService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.endusepartmodel")) {
            this.domain.clear();
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "modelNumber":  this.domain.queryData.modelNumber,
            "modelDesc":    this.domain.queryData.modelDesc,
            "loginid":      this.domain.queryData.loginid,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.endUsePartModelQueryService.getEndUsePartModelList(params)
            .then(data => {
                $log.info('endUsePartModelList: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.originalGridData = data.endUsePartModelList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.endusepartmodel.endusepartmodellist');
                }
            });
    }
}

export default EndUsePartModelQueryController;
