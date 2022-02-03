// LINT_TAG DD0DA431CF163C797B7F7D7B373A7D90A55AC339607ABDF5FC7FA1B14A2239E
'use strict';
import $log from 'hlog';
import contractToProgramRelationController from '../contractToProgramRelation.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';

class contractToProgramRelationQueryController extends contractToProgramRelationController {
    constructor(contractToProgramRelationQueryService, dataService, $state, contracttoprogramrelationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('contractToProgramRelationQuery', dataService, contracttoprogramrelationdomain, contractToProgramRelationQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.dataService = dataService;
        this.scope = $scope;
        this.domain = contracttoprogramrelationdomain;
        this.contractToProgramRelationQueryService = contractToProgramRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("contractToProgramRelationQuery tip:logout");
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
            "businessUnit": this.userData.businessUnit,
            "contract":     this.queryData.contract ? this.queryData.contract.toUpperCase() : "",
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getContractList(params)
            .then(data => {
                $log.info('ContractList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalContractWarningModal').modal('show');
                } else {
                    this.domain.contractList = data.data.contractList;
                    this.domain.selectedContract = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.contracttoprogramrelation.contracttoprogramrelationlist');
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

    clearContract() {
        this.queryData = [];
        this.domain.usingChildren = false;
    }
}

export default contractToProgramRelationQueryController;