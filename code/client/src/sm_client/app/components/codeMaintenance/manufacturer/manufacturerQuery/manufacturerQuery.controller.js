// LINT_TAG B16734025D5901F0414D152F4D5841DF07ABA09F835A0D1D2CCA422FFB59071B
'use strict';
import $log from 'hlog';
import ManufacturerController from '../manufacturer.controller';
import { openCountryCodeFindForm } from "../../../common/countryCodeFindForm/countryCodeFindForm.controller";
class ManufacturerQueryController extends ManufacturerController {
    constructor(manufacturerQueryService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $location, $timeout, manufacturerService) {
        super("manufacturerQuery", manufacturerService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $timeout);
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
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "manufacturer":         this.domain.queryData.manufacturer,
            "manufacturerDesc":     this.domain.queryData.manufacturerDesc,
            "city":                 this.domain.queryData.city,
            "state":                this.domain.queryData.state,
            "zip":                  this.domain.queryData.zip,
            "country":              this.domain.queryData.country,
            "issuingAgencyCode":    this.domain.queryData.issuingAgencyCode,
            "enterpriseIdentifier": this.domain.queryData.enterpriseIdentifier,
            "rStatus":              this.domain.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "queryLbu":             this.domain.queryData.usingChildren
        };
        this.manufacturerQueryService.getManufacturerList(params)
            .then(data => {
                $log.info('manufacturerList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.manufacturer ? data.manufacturer : [];
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.manufacturer.manufacturerlist');
                }
            });
    }

    openCountryCodeFindForm() {
        angular.element('#countryCodeQuery').modal('show');
        openCountryCodeFindForm(this);
    }

    countryCodeFindFormGridClickOK(data) {
        angular.element('#countryCodeQuery').modal('hide');
        this.domain.queryData.country = data[0].countryCode;
    }
}

export default ManufacturerQueryController;
