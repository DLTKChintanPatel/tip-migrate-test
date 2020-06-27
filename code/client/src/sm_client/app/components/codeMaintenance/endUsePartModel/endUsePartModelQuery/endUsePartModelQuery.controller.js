// LINT_TAG 3EA5A5288E8ABA1D76F2374F5CE1B164FED087BC6B895CBCA85561EBD3D73B3F
'use strict';
import $log from 'hlog';
import EndUsePartModelController from '../endUsePartModel.controller';

class EndUsePartModelQueryController extends EndUsePartModelController {
    constructor(endUsePartModelQueryService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $location, $timeout, endUsePartModelService) {
        super("endUsePartModelQuery", endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout);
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
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "modelNumber": this.domain.queryData.modelNumber,
            "modelDesc":   this.domain.queryData.modelDesc,
            "loginid":     this.domain.queryData.loginid,

            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
        };
        this.endUsePartModelQueryService.getEndUsePartModelList(params)
            .then(data => {
                $log.info('endUsePartModelList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.endUsePartModelList.map(row => {
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.endusepartmodel.endusepartmodellist');
                }
            });
    }
}

export default EndUsePartModelQueryController;
