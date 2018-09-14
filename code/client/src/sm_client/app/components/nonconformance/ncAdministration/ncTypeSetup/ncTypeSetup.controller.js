// LINT_TAG 70B460FFD55F15B8B3C46BD548071D7F886F3E4F55A694CD1A22B839682E7FB8
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';

class NcTypeSetupController extends ComponentController {
    constructor ( name, dataService, nctypesetupdomain, nctypesetupservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = nctypesetupdomain;
        this.nctypesetupservice = nctypesetupservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.vari = this.dataService.returnLanguage();

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncCauseCorrective tip:logout" );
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
        } );
    }
}

export default NcTypeSetupController;