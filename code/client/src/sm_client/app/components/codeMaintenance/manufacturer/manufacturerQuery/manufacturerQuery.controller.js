// LINT_TAG C824869EBF46CB57280C799AFCFD186A94FE13543BEDECED70401CB7CE72B30C
'use strict';
import $log from 'hlog';
import ManufacturerController from '../manufacturer.controller'
import { openCountryCodeFindForm } from "../../../common/countryCodeFindForm/countryCodeFindForm.controller";
class ManufacturerQueryController extends ManufacturerController {
    constructor(manufacturerQueryService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $location, $timeout, manufacturerService) {
        super("manufacturerQuery", manufacturerQueryService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.manufacturerQueryService = manufacturerQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.manufacturerService = manufacturerService;
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
    }

    queryData() {
        $log.info('queryData');
        let params = {
            manufacturer: this.domain.queryData.manufacturer,
            manufacturerDesc: this.domain.queryData.manufacturerDesc,
            city: this.domain.queryData.city,
            state: this.domain.queryData.state,
            zip: this.domain.queryData.zip,
            country: this.domain.queryData.country,
            // TODO: Agency Code and Enterprise Identifier need to be added
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.manufacturerQueryService.getManufacturerList(params)
            .then(data => {
                $log.info('manufacturerList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.manufacturerList ? data.manufacturerList : [];
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.manufacturer.manufacturerlist');
                }
            });
    }

    openCountryCodeFindForm(){
        angular.element('#countryCodeQuery').modal('show');
        openCountryCodeFindForm(this);
    }

    countryCodeFindFormGridClickOK(data){
        angular.element('#countryCodeQuery').modal('hide');
        this.domain.queryData.country = data[0].countryCode;
    }

}

export default ManufacturerQueryController;
