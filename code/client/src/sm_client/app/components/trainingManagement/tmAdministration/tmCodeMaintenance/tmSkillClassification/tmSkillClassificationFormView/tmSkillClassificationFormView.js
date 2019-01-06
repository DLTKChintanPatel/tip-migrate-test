// LINT_TAG E4A72F74CE858A13E7631E95C4170AD293A3E36F63487E9A5D7B4DE74DBB4201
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