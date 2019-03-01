// LINT_TAG C14062287422937EF1A20A64D5CB3A4EAC2D6D408255A90358593E4C0A6A7968
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import * as dx from 'DevExpress';

class documentManagementController extends ComponentController {
    constructor ( name, dataService, documentManagementdomain, documentManagementservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService ) {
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
