// LINT_TAG 40844AB8065EF638B86255A8975DF16A8CC757F72E3F619158CC17A28F0297FE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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