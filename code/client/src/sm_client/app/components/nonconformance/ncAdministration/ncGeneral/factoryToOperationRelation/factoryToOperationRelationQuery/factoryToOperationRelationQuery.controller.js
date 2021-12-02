// LINT_TAG 27B061E5062B7CE17FA0BC4954D77E1592885BD0352AE1780BCB15E7B24F9C58
'use strict';
import $log from 'hlog';
import factoryToOperationRelationController from '../factoryToOperationRelation.controller';
import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';

class factoryToOperationRelationQueryController extends factoryToOperationRelationController {
    constructor(factoryToOperationRelationQueryService, dataService, $state, factorytooperationrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('factoryToOperationRelationQuery', dataService, factorytooperationrelationdomain, factoryToOperationRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = factorytooperationrelationdomain;
        this.factoryToOperationRelationQueryService = factoryToOperationRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("factoryToOperationRelationQuery tip:logout");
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
                    this.domain.selectedFactoryIndex = -1;
                    this.domain.selectedFactory = null;
                    this.domain.gridSettings = {};
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.factorytooperationrelation.factorytooperationrelationlist');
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

export default factoryToOperationRelationQueryController;