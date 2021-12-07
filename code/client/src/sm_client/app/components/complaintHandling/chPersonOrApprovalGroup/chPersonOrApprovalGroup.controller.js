// LINT_TAG B63B61A2BB8C3DDEA33678E4E14B95E1FAF95676999C11ADFDFB436D28467BEA

'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';

class ChPersonOrApprovalGroupController extends ComponentController {
    constructor ( name, dataService, chPersonOrApprovalGroupDomain, chPersonOrApprovalGroupService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope, chPersonOrApprovalGroupDomain);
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