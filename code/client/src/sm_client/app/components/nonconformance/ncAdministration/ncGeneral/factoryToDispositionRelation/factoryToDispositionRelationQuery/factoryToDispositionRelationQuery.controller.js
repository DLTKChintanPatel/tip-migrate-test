// LINT_TAG 105178F06285FFBB20BCAE0AB8FBC4058C7303B04D798FA00EA8B9A54C7E7882
'use strict';
import $log from 'hlog';
import factoryToDispositionRelationController from '../factoryToDispositionRelation.controller';
import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';

class factoryToDispositionRelationQueryController extends factoryToDispositionRelationController {
    constructor(factoryToDispositionRelationQueryService, dataService, $state, factorytodispositionrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('factoryToDispositionRelationQuery', dataService, factorytodispositionrelationdomain, factoryToDispositionRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = factorytodispositionrelationdomain;
        this.factoryToDispositionRelationQueryService = factoryToDispositionRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("factoryToDispositionRelationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    queryFactory() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "factoryCode":  this.queryData.factoryCode ? this.queryData.factoryCode.toUpperCase() : "",
            "factoryDesc":  this.queryData.factoryDesc ? this.queryData.factoryDesc : "",
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getNcFactoryList(params)
            .then(data => {
                $log.info('FactoryList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalFactoryWarningModal').modal('show');
                } else {
                    this.domain.originalGridData = data.data.factoryList;
                    this.domain.selectedFactory = null;
                    this.domain.factoryDispositionData = null;
                    this.domain.factoryList = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.factorytodispositionrelation.factorytodispositionrelationlist');
    }

    //Find Form Start

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.queryData.factoryCode = selectedRow[0].factoryCode;
    }

    //Find Form End

    clearFactory() {
        this.queryData = [];
        this.domain.usingChildren = false;
    }
}

export default factoryToDispositionRelationQueryController;