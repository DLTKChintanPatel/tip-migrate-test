// LINT_TAG 68D500C08AC22AA635556EDBB08267CD81B22CAA6965BCAD50C83A4236ECAE12
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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