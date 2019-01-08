// LINT_TAG 241558BDCF5C15ADBCDC3E67B5A3B43A2565B958FDE1EB735DE97A9B2FA08A64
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
import tmPersonnelType from './tmAdministration/tmCodeMaintenance/tmPersonnelType/tmPersonnelType';
import tmSkillClassification from './tmAdministration/tmCodeMaintenance/tmSkillClassification/tmSkillClassification';
import tmTrainingMethod from './tmAdministration/tmCodeMaintenance/tmTrainingMethod/tmTrainingMethod';
import tmSurveyFollowUpFreq from './tmAdministration/tmCodeMaintenance/tmSurveyFollowUpFreq/tmSurveyFollowUpFreq';
import tmRoomSetup from './tmAdministration/tmCodeMaintenance/tmRoomSetup/tmRoomSetup';
import tmTrainingType from './tmAdministration/tmCodeMaintenance/tmTrainingType/tmTrainingType';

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
    tmPersonnelType.name,
    tmSkillClassification.name,
    tmTrainingMethod.name,
    tmSurveyFollowUpFreq.name,
    tmRoomSetup.name,
    tmTrainingType.name,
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