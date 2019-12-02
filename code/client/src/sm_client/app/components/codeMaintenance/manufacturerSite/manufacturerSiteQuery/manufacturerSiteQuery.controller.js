// LINT_TAG 4E86B1E92FC4BBF92A41458C6FDF4102B35D045A03E58515C73D1E5EDDC2A6D1
'use strict';
import $log from 'hlog';
import ManufacturerSiteController from '../manufacturerSite.controller';

class ManufacturerSiteQueryController extends ManufacturerSiteController {
    constructor(manufacturerSiteQueryService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $location, $timeout, manufacturerSiteService, messageDialogBoxService) {
        super("manufacturerSiteQuery", manufacturerSiteService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.manufacturerSiteQueryService = manufacturerSiteQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.manufacturerSiteService = manufacturerSiteService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.manufacturersite")) {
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
            "manufactureSite":     this.domain.queryData.manufactureSite,
            "manufactureSiteDesc": this.domain.queryData.manufactureSiteDesc,
            "rStatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
        };
        this.manufacturerSiteQueryService.getManufacturerSiteList(params)
            .then(data => {
                $log.info('manufacturerSiteList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.manufacturerSiteList.map(row => {
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.manufacturersite.manufacturersitelist');
                }
            });
    }
}

export default ManufacturerSiteQueryController;
