// LINT_TAG 2788C8BF3D85A2ECB402271CFF309CD13940296729ABB0B07870E6871318946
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