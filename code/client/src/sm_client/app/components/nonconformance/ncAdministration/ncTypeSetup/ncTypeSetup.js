'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupService from './ncTypeSetup.svc';
import ncTypeSetupComponent from './ncTypeSetup.component';

let ncTypeSetup = angular.module('app.nctypesetup', [
    'ui.router',
    'ui.bootstrap'
])
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup', {
                url:      '/nctypesetup',
                template: '<nctypesetup></nctypesetup>'
            } );
    } )
    .directive( 'nctypesetup', ncTypeSetupComponent )
    .factory( 'ncTypeSetupService', ncTypeSetupService.factory );
export default ncTypeSetup;