// LINT_TAG 2686CA0E6D52D6DE2C354FA09A642FC0A325694B98E87C0929C4D0F2C2CBE42A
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
import tmRoomSetup from './tmAdministration/tmCodeMaintenance/tmRoomSetup/tmRoomSetup';
import tmTrainingType from './tmAdministration/tmCodeMaintenance/tmTrainingType/tmTrainingType';
import tmSetup from './tmAdministration/tmSetup/tmSetup';
import tmEscalation from './tmAdministration/tmGeneral/tmEscalation/tmEscalation';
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
    tmRoomSetup.name,
    tmTrainingType.name,
    tmSetup.name,
    tmCourseTemplate.name,
    tmJobToSkill.name,
    tmEscalation.name,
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
