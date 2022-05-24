// LINT_TAG B8D1D5923E773156E9912D1BE82B506C239CC70DD5836612D90B9F042FE1F983
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import tmSkillLevelListComponent from './tmSkillLevelList.component';
import tmSkillLevelListService from './tmSkillLevelList.svc';

let tmSkillLevelList = angular.module('tmSkillLevelList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmskilllevel.tmskilllevellist', {
                url: '/tmskilllevellist',
                template: '<tmskilllevellist></tmskilllevellist>',
            });
    })
.directive('tmskilllevellist', tmSkillLevelListComponent)
.factory('tmSkillLevelListService', tmSkillLevelListService.factory);

export default tmSkillLevelList;