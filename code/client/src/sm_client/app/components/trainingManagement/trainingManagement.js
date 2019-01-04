// LINT_TAG 45F7A8B31D10BA65E6C733D1BE39FA99EF37605D8DA5234B4B2269DDF5FBE389
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import trainingManagementDomain from './trainingManagement.domain';
import trainingManagementService from './trainingManagement.svc';
import 'angular-ui-sortable';
import template from './trainingManagement.html!text';
import controller from './trainingManagementState.controller';

import tmJobType from './tmAdministration/tmCodeMaintenance/tmJobType/tmJobType';
import tmPersonnelClass from './tmAdministration/tmCodeMaintenance/tmPersonnelClass/tmPersonnelClass';

import tmSetup from './tmAdministration/tmSetup/tmSetup';

let trainingManagementComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let trainingManagement = angular.module( 'app.trainingmanagement', [
    'ui.router',
    'ui.bootstrap',
    tmJobType.name,
    tmPersonnelClass.name,
    tmSetup.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.trainingmanagement', {
                "abstract": true,
                "url":      '/trainingmanagement',
                "template": '<trainingmanagement></trainingmanagement>'
            } );
    } )
    .directive( 'trainingmanagement', trainingManagementComponent )
    .factory( 'trainingmanagementdomain', trainingManagementDomain.factory )
    .factory( 'trainingmanagementservice', trainingManagementService.factory );
export default trainingManagement;