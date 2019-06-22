// LINT_TAG 9810FBF4C5FD00832E7FEFC6E17C542F6D05435DAB18FA855E9AC7C2358593C7
'use strict';
import $log from 'hlog';
import contractToLocationRelationController from '../contractToLocationRelation.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';

class contractToLocationRelationQueryController extends contractToLocationRelationController {
    constructor(contractToLocationRelationQueryService, dataService, $state, contracttolocationrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('contractToLocationRelationQuery', dataService, contracttolocationrelationdomain, contractToLocationRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = contracttolocationrelationdomain;
        this.contractToLocationRelationQueryService = contractToLocationRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("contractToLocationRelationQuery tip:logout");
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

    queryContract() {
        let params = {
            businessUnit: this.userData.businessUnit,
            contract: this.queryData.contract ? this.queryData.contract.toUpperCase() : "",
        }
        this.dataService.getContractList(params)
            .then(data => {
                $log.info('ContractList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalContractWarningModal').modal('show');
                }
                else {
                    this.domain.contractList = data.data.contractList;
                    this.domain.selectedContract =  null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab(){
        this.$state.go('app.contracttolocationrelation.contracttolocationrelationlist'); 
    }

    //Find Form Start

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.queryData.contract = selectedRow[0].contract;
    }

    //Find Form End

    clearContract(){
        this.queryData = [];
    }
}

export default contractToLocationRelationQueryController;