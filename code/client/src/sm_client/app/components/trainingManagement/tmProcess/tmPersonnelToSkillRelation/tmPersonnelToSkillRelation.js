// LINT_TAG A31B8B78921F022630EAF0D1B64EAC78F746E7BF7353280D20D2DF723C8717A7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmPersonnelToSkillRelationComponent from './tmPersonnelToSkillRelation.component';
import 'angular-sanitize';
import tmPersonnelToSkillRelationService from './tmPersonnelToSkillRelation.svc';
import tmPersonnelToSkillRelationQuery from './tmPersonnelToSkillRelationQuery/tmPersonnelToSkillRelationQuery';
import tmPersonnelToSkillRelationList from './tmPersonnelToSkillRelationList/tmPersonnelToSkillRelationList';
import tmSkillRelationList from './tmSkillRelationList/tmSkillRelationList';
// import tmPersonnelToSkillRelationTraining from './tmPersonnelToSkillRelationTraining/tmPersonnelToSkillRelationTraining';
import tmPersonnelToSkillRelationDomain from './tmPersonnelToSkillRelation.domain';

import 'angular-ui-sortable';

let tmPersonnelToSkillRelation = angular.module('app.tmpersonneltoskillrelation', [
    'ui.router',
    'ui.bootstrap',
    tmPersonnelToSkillRelationQuery.name,
    tmPersonnelToSkillRelationList.name,
    tmSkillRelationList.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonneltoskillrelation', {
                abstract: true,
                url: '/tmpersonneltoskillrelation',
                template: '<tmpersonneltoskillrelation></tmpersonneltoskillrelation>',
                params: {
                    accessType: null,
                },
            });
    })
.directive('tmpersonneltoskillrelation', tmPersonnelToSkillRelationComponent)
.factory('tmpersonneltoskillrelationdomain', tmPersonnelToSkillRelationDomain.factory)
.factory('tmpersonneltoskillrelationservice', tmPersonnelToSkillRelationService.factory)
export default tmPersonnelToSkillRelation;
