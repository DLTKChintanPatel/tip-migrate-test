// LINT_TAG 23E5330FE53356D6C2B7BD5561CFE3FA5AFE1C1F1FBEAFACC89B1CEB3EA8A1FC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmSkillClassificationListComponent from './tmSkillClassificationList.component';
import tmSkillClassificationListService from './tmSkillClassificationList.svc';

let tmSkillClassificationList = angular.module('tmSkillClassificationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmskillclassification.tmskillclassificationlist', {
                url: '/tmskillclassificationlist',
                template: '<tmskillclassificationlist></tmskillclassificationlist>'
            });
    })
.directive('tmskillclassificationlist', tmSkillClassificationListComponent)
.factory('tmSkillClassificationListService', tmSkillClassificationListService.factory);

export default tmSkillClassificationList;