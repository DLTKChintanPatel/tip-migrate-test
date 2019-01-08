// LINT_TAG BD28CC540C00F670675434B6C722808F8D043C96E6ABF0E81C6619BFD6EABAD4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmSkillClassificationFormViewComponent from './tmSkillClassificationFormView.component';
import tmSkillClassificationFormViewService from './tmSkillClassificationFormView.svc';

let tmSkillClassificationFormView = angular.module('tmSkillClassificationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmskillclassification.tmskillclassificationformview', {
                url: '/tmskillclassificationformview',
                template: '<tmskillclassificationformview></tmskillclassificationformview>'
            });
    })
.directive('tmskillclassificationformview', tmSkillClassificationFormViewComponent)
.factory('tmSkillClassificationFormViewService', tmSkillClassificationFormViewService.factory);

export default tmSkillClassificationFormView;