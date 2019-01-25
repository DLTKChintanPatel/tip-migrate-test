// LINT_TAG BE51FB2F6FD913EAB144FB9018D3806584C893EB467FF6E1FE4D0185BDFFCB04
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
