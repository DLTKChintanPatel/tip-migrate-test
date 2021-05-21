// LINT_TAG 696BBC57909383D2578EBCB513F3E512E7ECBEF1DBF6A1B444944723032C80C3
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
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "fedSupplyClass":     this.domain.queryData.fedSupplyClass,
            "fedSupplyClassDesc": this.domain.queryData.fedSupplyClassDesc,
            "status":             this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit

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
                    this.domain.gridSettings = null;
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
