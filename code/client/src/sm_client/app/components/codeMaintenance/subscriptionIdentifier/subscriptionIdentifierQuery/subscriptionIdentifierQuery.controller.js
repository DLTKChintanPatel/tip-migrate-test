// LINT_TAG 56D3B01EA6DBE5FC47C4A33E10590A5C10AB7E05785C036C5AB356C9F5B598FE
'use strict';
import $log from 'hlog';
import SubscriptionIdentifierController from '../subscriptionIdentifier.controller'

class SubscriptionIdentifierQueryController extends SubscriptionIdentifierController {
    constructor(subscriptionIdentifierQueryService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope, $location, $timeout, subscriptionIdentifierService) {
        super("subscriptionidentifierquery", subscriptionIdentifierQueryService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.subscriptionIdentifierQueryService = subscriptionIdentifierQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.subscriptionIdentifierService = subscriptionIdentifierService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.subscriptionidentifier")) {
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
            subscriptionIdent: this.domain.queryData.subscriptionIdent,
            subscriptionDesc: this.domain.queryData.subscriptionDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.includeChild
        };
        this.subscriptionIdentifierQueryService.getSubscriptionIdentifierList(params)
            .then(data => {
                $log.info('subscriptionIdentifierList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.subscriptionIdentifierList.map(row => {
                        row.tipDefault = (row.tipDefault == 'T') ? true : false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.subscriptionidentifier.subscriptionidentifierlist');
                }
            });
    }

}

export default SubscriptionIdentifierQueryController;
