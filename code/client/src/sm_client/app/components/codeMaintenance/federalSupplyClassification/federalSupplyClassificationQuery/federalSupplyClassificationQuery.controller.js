// LINT_TAG 95CD0F4B59C22B69037C5804417F3D9081144E63CF55DDC3422A96F619F1BCAB
'use strict';
import $log from 'hlog';
import FederalSupplyClassificationController from '../federalSupplyClassification.controller'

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
    }

    queryData() {
        $log.info('queryData');
        let params = {
            fedSupplyClass: this.domain.queryData.fedSupplyClass,
            fedSupplyClassDesc: this.domain.queryData.fedSupplyClassDesc,
            RStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,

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
                    this.navToListTab();
                }
            });

          
    }

    listFederalSupplyClassification(params) {
        return this.dataService.listFederalSupplyClassification(params).then(result => result.data);
    }
}

export default FederalSupplyClassificationQueryController;
