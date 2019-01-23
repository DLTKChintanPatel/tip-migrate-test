// LINT_TAG B33D095C957CAB5D1D20CF3176C50FF62B51FD4C014A902A643EBB96562D0CA9

'use strict';
import ComponentController from './../../components.controller';

class ChPersonOrApprovalGroupController extends ComponentController {
    constructor ( name, dataService, chPersonOrApprovalGroupDomain, chPersonOrApprovalGroupService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope );
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = chPersonOrApprovalGroupDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.chPersonOrApprovalGroupService = chPersonOrApprovalGroupService;
        this.vari = this.dataService.returnLanguage();

        this.domain.isScreenReadOnly = $stateParams && $stateParams.accessType && $stateParams.accessType == "E";

        $scope.$on( 'tip:logout', () => {
            $log.info( "chPersonOrApprovalGroup tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        });

        let self = this;
    }
}

export default ChPersonOrApprovalGroupController;