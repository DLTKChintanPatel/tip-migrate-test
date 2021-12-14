// LINT_TAG EEA757C3F16D4459E0FBEEFACE9D4F193EDF77BF0D49FFB93B735B42EE6CCD95
'use strict';
import $log from 'hlog';
import FederalSupplyClassificationController from '../federalSupplyClassification.controller';

class FederalSupplyClassificationQueryController extends FederalSupplyClassificationController {
    constructor(federalSupplyClassificationQueryService, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope, $location, $timeout, federalsupplyclassificationservice) {
        super(federalSupplyClassificationQueryService, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.federalsupplyclassificationQueryService = federalSupplyClassificationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.federalsupplyclassificationService = federalsupplyclassificationservice;
        this.domain = federalsupplyclassificationdomain;
        $scope.$on('RECORD_CHANGED', function () {
            $log.info('recordChanged');
        });
    }
    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "fedSupplyClass":     this.domain.queryData.fedSupplyClass,
            "fedSupplyClassDesc": this.domain.queryData.fedSupplyClassDesc,
            "status":             this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.usingChildren

        };

        this.listFederalSupplyClassification(params)
            .then(data => {
                $log.info('listFederalSupplyClassification: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistFederalSupplyClassificationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtFedSupplyClassList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.domain.createMapSource();
                    this.navToListTab();
                }
            });
    }

    listFederalSupplyClassification(params) {
        return this.dataService.listFederalSupplyClassification(params).then(result => result.data);
    }
}

export default FederalSupplyClassificationQueryController;
