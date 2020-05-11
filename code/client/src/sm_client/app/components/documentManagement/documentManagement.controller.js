// LINT_TAG 7134328C9A0DCA324D4F792DCB21127128A255EB2C01291DBE6F7094A41150F3
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import * as dx from 'DevExpress/dist/js/dx.all';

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
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if( !this.domain.getPwadmin() ) {
            this.getPwadmin();
        }
        this.domain.userHasEditAccess = this.getUserHasEditAccess( this );
        this.currentState = $state.current.name;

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
