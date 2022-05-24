// LINT_TAG ED67F4C021FD8460D344E8985831BE0A1567D3104A908FBEA6F1472391EC12A0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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