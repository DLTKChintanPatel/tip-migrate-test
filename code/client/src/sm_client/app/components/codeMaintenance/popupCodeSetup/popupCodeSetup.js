// LINT_TAG 9A99BEFE9FFCA2F171957FE53EB76ADAD0634D5071F668A8A20E4BB3754CC7D5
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