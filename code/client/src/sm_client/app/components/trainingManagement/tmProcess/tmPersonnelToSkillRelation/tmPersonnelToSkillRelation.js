// LINT_TAG 4BFDC066075BB5557B5609D121D0AAE2E77F5D0E303B3A3B7C9E000BFF3421BA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmPersonnelToSkillRelationComponent from './tmPersonnelToSkillRelation.component';
import 'angular-sanitize';
import tmPersonnelToSkillRelationService from './tmPersonnelToSkillRelation.svc';
import tmPersonnelToSkillRelationQuery from './tmPersonnelToSkillRelationQuery/tmPersonnelToSkillRelationQuery';
// import tmPersonnelToSkillRelationList from './tmPersonnelToSkillRelationList/tmPersonnelToSkillRelationList';
// import tmPersonnelToSkillRelationDetail from './tmPersonnelToSkillRelationDetail/tmPersonnelToSkillRelationDetail';
// import tmPersonnelToSkillRelationTraining from './tmPersonnelToSkillRelationTraining/tmPersonnelToSkillRelationTraining';
import tmPersonnelToSkillRelationDomain from './tmPersonnelToSkillRelation.domain';

import 'angular-ui-sortable';

let tmPersonnelToSkillRelation = angular.module('app.tmpersonneltoskillrelation', [
    'ui.router',
    'ui.bootstrap',
    tmPersonnelToSkillRelationQuery.name,
    // tmPersonnelToSkillRelationList.name,
    // tmPersonnelToSkillRelationDetail.name,
    // tmPersonnelToSkillRelationTraining.name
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
