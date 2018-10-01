// LINT_TAG D7E653E9DED16FAEEC0EF1C39F8C70E9606858626F26E55B60A9B22C088F481E
'use strict';
import $log from 'hlog';
import factoryToDefectRelationController from '../factoryToDefectRelation.controller';
import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';

class factoryToDefectRelationQueryController extends factoryToDefectRelationController {
    constructor(factoryToDefectRelationQueryService, dataService, $state, factorytodefectrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('factoryToDefectRelationQuery', dataService, factorytodefectrelationdomain, factoryToDefectRelationQueryService, $state, $stateParams, $q, $scope, $timeout);

        this.dataService = dataService;
        this.scope = $scope;
        this.domain = factorytodefectrelationdomain;
        this.factoryToDefectRelationQueryService = factoryToDefectRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("factoryToDefectRelationQuery tip:logout");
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
            businessUnit: this.userData.businessUnit,
            factoryCode: this.queryData.factoryCode ? this.queryData.factoryCode.toUpperCase() : "",
        }
        this.dataService.getNcFactoryList(params)
            .then(data => {
                $log.info('FactoryList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalFactoryWarningModal').modal('show');
                }
                else {
                    this.domain.factoryCodeList = data.data.factoryList;
                    this.domain.selectedFactory = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab(){
        this.$state.go('app.factorytodefectrelation.factorytodefectrelationlist'); 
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

    clearFactory(){
        this.queryData = [];
    }
}

export default factoryToDefectRelationQueryController;