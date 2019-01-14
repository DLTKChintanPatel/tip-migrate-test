// LINT_TAG F5DB8662BDEC8E3F3C370DB0D9E784329FFC7BD62BCC443AE13EB9BB32DE8D5B
'use strict';
import $log from 'hlog';
import ManufacturerSiteController from '../manufacturerSite.controller'

class ManufacturerSiteQueryController extends ManufacturerSiteController {
    constructor(manufacturerSiteQueryService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $location, $timeout, manufacturerSiteService) {
        super("manufacturerSiteQuery", manufacturerSiteService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $timeout)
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
            manufactureSite: this.domain.queryData.manufactureSite,
            manufactureSiteDesc: this.domain.queryData.manufactureSiteDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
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
