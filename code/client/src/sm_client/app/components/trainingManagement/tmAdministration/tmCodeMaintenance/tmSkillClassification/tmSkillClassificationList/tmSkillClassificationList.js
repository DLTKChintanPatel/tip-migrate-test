// LINT_TAG B104598D621565BDBDBED8E95A366A9AF167323E03086BD516C3D7E8CD45B328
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