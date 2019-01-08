// LINT_TAG 5A4D9CA643F0B7896E11A53F1540CB36401D3F31F9CE48835C559D9C94BF4D8D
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