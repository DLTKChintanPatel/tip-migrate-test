// LINT_TAG 3320467AEA9B1BF9863A3D49D2EF3D036EB0FB7D41F44A7B553273638A6E0C05
'use strict';
import $log from 'hlog';
import FactoryCodeController from '../factoryCode.controller';

class FactoryCodeQueryController extends FactoryCodeController {
    constructor(factoryCodeQueryService, dataService, $state, factorycodedomain, $stateParams, $q, $scope, $location, $timeout, factorycodeservice, messageDialogBoxService) {
        super(factoryCodeQueryService, dataService, $state, factorycodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.factoryCodeQueryService = factoryCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.factoryCodeService = factorycodeservice;
        this.domain = factorycodedomain;
        $scope.$on('RECORD_CHANGED', function () {
            $log.info('recordChanged');
        });
    }
    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "factoryCode":  this.domain.queryData.factoryCode,
            "factoryDesc":  this.domain.queryData.factoryDesc,
            "RStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "appliesToAm":  this.convertCheckbox(this.domain.queryData.appliesToAm),
            "appliesToIp":  this.convertCheckbox(this.domain.queryData.appliesToIp),
            "appliesToRi":  this.convertCheckbox(this.domain.queryData.appliesToRi),
            "appliesToNc":  this.convertCheckbox(this.domain.queryData.appliesToNc),
            "appliesToCa":  this.convertCheckbox(this.domain.queryData.appliesToCa),
            "appliesToDm":  this.convertCheckbox(this.domain.queryData.appliesToDm),
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.listFactoryCodes(params)
            .then(data => {
                $log.info('listFactoryCodes: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessFactoryCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gFactoryCodesList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            });
    }

    listFactoryCodes(params) {
        return this.dataService.listFactoryCodes(params).then(result => result.data);
    }
}

export default FactoryCodeQueryController;
