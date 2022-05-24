// LINT_TAG DA44121467C824208517A9F1BE6C9F7B15A943FC4403DACF31FB15782D1AE8AD
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import * as dx from 'devextreme/dist/js/dx.all';

class documentManagementController extends ComponentController {
    constructor ( name, dataService, documentManagementdomain, documentManagementservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, $http ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = documentManagementdomain;
        this.documentManagementservice = documentManagementservice;
        this.dataService = dataService;
        this.$compile = $compile;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.domain.allAttachmentBarSettings = [];
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ( !this.domain.getPwadmin() ) {
            this.getPwadmin();
        }
        this.domain.userHasEditAccess = this.getUserHasEditAccess( this );
        this.currentState = $state.current.name;

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    getUserHasEditAccess ( thisScope ) {
        return ( !thisScope.objectIsEmpty( thisScope.userData.menuAccessMap.DMfrmDmProcess646 ) && thisScope.userData.menuAccessMap.DMfrmDmProcess646.accessType == 'E' );
    }

    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getDmPwAdmin( params )
            .then( data => {
                $log.info( 'get pwadmin: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.setPwadmin( data.data.dmPwadmin );
                }
            } );
    }
}

export default documentManagementController;
