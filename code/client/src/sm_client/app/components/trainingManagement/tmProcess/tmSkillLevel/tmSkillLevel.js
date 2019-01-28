// LINT_TAG 25B46E998AD1BA1E302DA24C0683723441DA4B04B7EF3F2C3D4277CAC6AD10DC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmSkillLevelComponent from './tmSkillLevel.component';
import 'angular-sanitize';
import tmSkillLevelService from './tmSkillLevel.svc';
import tmSkillLevelQuery from './tmSkillLevelQuery/tmSkillLevelQuery';
import tmSkillLevelList from './tmSkillLevelList/tmSkillLevelList';
import tmSkillLevelDetail from './tmSkillLevelDetail/tmSkillLevelDetail';
import tmSkillLevelTraining from './tmSkillLevelTraining/tmSkillLevelTraining';
import tmSkillLevelDomain from './tmSkillLevel.domain';

import 'angular-ui-sortable';

let tmSkillLevel = angular.module('app.tmskilllevel', [
    'ui.router',
    'ui.bootstrap',
    tmSkillLevelQuery.name,
    tmSkillLevelList.name,
    tmSkillLevelDetail.name,
    tmSkillLevelTraining.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmskilllevel', {
                abstract: true,
                url: '/tmskilllevel',
                template: '<tmskilllevel></tmskilllevel>',
                params: {
                    accessType: null,
                },
            });
    })
.directive('tmskilllevel', tmSkillLevelComponent)
.factory('tmskillleveldomain', tmSkillLevelDomain.factory)
.factory('tmskilllevelservice', tmSkillLevelService.factory)
export default tmSkillLevel;
