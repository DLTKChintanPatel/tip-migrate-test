// LINT_TAG E44E37FC2311FAF0DE0BFE4ABF0E505902CB7B31FBC9700A1E166F8D7E67F364
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmPersonnelToSkillRelationComponent from './tmPersonnelToSkillRelation.component';
import 'angular-sanitize';
import tmPersonnelToSkillRelationService from './tmPersonnelToSkillRelation.svc';
import tmPersonnelToSkillRelationQuery from './tmPersonnelToSkillRelationQuery/tmPersonnelToSkillRelationQuery';
// import tmPersonnelToSkillRelationList from './tmPersonnelToSkillRelationList/tmPersonnelToSkillRelationList';
import tmSkillRelationList from './tmSkillRelationList/tmSkillRelationList';
// import tmPersonnelToSkillRelationTraining from './tmPersonnelToSkillRelationTraining/tmPersonnelToSkillRelationTraining';
import tmPersonnelToSkillRelationDomain from './tmPersonnelToSkillRelation.domain';
import MessageDialogBox from '../../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let tmPersonnelToSkillRelation = angular.module('app.tmpersonneltoskillrelation', [
    'ui.router',
    'ui.bootstrap',
    tmPersonnelToSkillRelationQuery.name,
    // tmPersonnelToSkillRelationList.name,
    tmSkillRelationList.name,
    MessageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonneltoskillrelation', {
                "abstract": true,
                "url":      '/tmpersonneltoskillrelation',
                "template": '<tmpersonneltoskillrelation></tmpersonneltoskillrelation>',

            });
    })
    .directive('tmpersonneltoskillrelation', tmPersonnelToSkillRelationComponent)
    .factory('tmpersonneltoskillrelationdomain', tmPersonnelToSkillRelationDomain.factory)
    .factory('tmpersonneltoskillrelationservice', tmPersonnelToSkillRelationService.factory);
export default tmPersonnelToSkillRelation;
