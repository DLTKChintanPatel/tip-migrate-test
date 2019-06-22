// LINT_TAG AC7BCC0D90A57BDE1E033B1B035014CC6C92871F5BC8CFA6800152E56977B51B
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
import tmEscalation from './tmAdministration/tmGeneral/tmEscalation/tmEscalation';
import tmJobToSkill from './tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill';
import tmCourseTemplate from './tmCourseTemplate/tmCourseTemplate';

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
    tmCourseTemplate.name,
    tmJobToSkill.name,
    tmEscalation.name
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
