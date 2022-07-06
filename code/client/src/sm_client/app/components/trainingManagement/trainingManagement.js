// LINT_TAG 21174FB0D9FE5C58DA1A0E9D884D203E0D7DB32801A3BD526AE4E48B42CE5301
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import trainingManagementDomain from './trainingManagement.domain';
import trainingManagementService from './trainingManagement.svc';
import 'angular-ui-sortable';
import template from './trainingManagement.html-modified.js';
import controller from './trainingManagementState.controller';
import tmSetup from './tmAdministration/tmSetup/tmSetup';
// import tmEscalation from './tmAdministration/tmGeneral/tmEscalation/tmEscalation';
import tmJobToSkill from './tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill';
import tmCourseTemplate from './tmCourseTemplate/tmCourseTemplate';
import tmReports from './tmReports/tmReports';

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
    tmSetup.name,
    tmCourseTemplate.name,
    tmJobToSkill.name,
    // tmEscalation.name,
    tmReports.name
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
