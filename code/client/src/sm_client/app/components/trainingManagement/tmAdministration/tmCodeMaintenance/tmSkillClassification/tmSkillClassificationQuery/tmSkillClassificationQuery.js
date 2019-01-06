// LINT_TAG C8F9F45B8E2E5FC5400AEA068037B384556BC2F92854B4BB600B768B2B7CC908
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmSkillClassificationQueryComponent from './tmSkillClassificationQuery.component';
import tmSkillClassificationQueryService from './tmSkillClassificationQuery.svc';

let tmSkillClassificationQuery = angular.module('tmSkillClassificationQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmskillclassification.tmskillclassificationquery', {
                url: '/tmskillclassificationquery',
                template: '<tmskillclassificationquery></tmskillclassificationquery>'
            });
    })
.directive('tmskillclassificationquery', tmSkillClassificationQueryComponent)
.factory('tmSkillClassificationQueryService', tmSkillClassificationQueryService.factory);

export default tmSkillClassificationQuery;