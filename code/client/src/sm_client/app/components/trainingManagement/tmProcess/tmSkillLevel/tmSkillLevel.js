// LINT_TAG 204FEFDD4517E9A1C9720A7C5315415ADC7AF69DB12DFE360FE93D3477CB513A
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
import Grid from '../../../grid/grid';
import * as dx from 'DevExpress';


import 'angular-ui-sortable';

let tmSkillLevel = angular.module('app.tmskilllevel', [
    'dx',
    'grid',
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
