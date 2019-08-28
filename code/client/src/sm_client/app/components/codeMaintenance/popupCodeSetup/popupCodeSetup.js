// LINT_TAG A2FD6E4E8EE571809E39462C81F022C087343A35F62A2B25982A71DB4646E702
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import popupCodeSetupComponent from './popupCodeSetup.component';
import popupCodeSetupDomain from './popupCodeSetup.domain';
import popupCodeSetupService from './popupCodeSetup.svc';
import 'angular-ui-sortable';

let popupCodeSetup = angular.module( 'popupcodesetup', [
    'ui.router',
    'ui.bootstrap'
])
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.popupcodesetup', {
                "url":      '/popupcodesetup',
                "template": '<popupcodesetup></popupcodesetup>'
            } );
    } )
    .directive( 'popupcodesetup', popupCodeSetupComponent )
    .factory( 'popupcodesetupdomain', popupCodeSetupDomain.factory )
    .factory( 'popupcodesetupservice', popupCodeSetupService.factory );
export default popupCodeSetup;