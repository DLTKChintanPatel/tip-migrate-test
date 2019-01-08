// LINT_TAG BA3AC6DF9280EBBAA41AF97973C5BA966680ECAAEB9187AADC7D36136D984624
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmTrainingMethodFormViewComponent from './tmTrainingMethodFormView.component';
import tmTrainingMethodFormViewService from './tmTrainingMethodFormView.svc';

let tmTrainingMethodFormView = angular.module('tmTrainingMethodFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmtrainingmethod.tmtrainingmethodformview', {
                url: '/tmtrainingmethodformview',
                template: '<tmtrainingmethodformview></tmtrainingmethodformview>'
            });
    })
.directive('tmtrainingmethodformview', tmTrainingMethodFormViewComponent)
.factory('tmTrainingMethodFormViewService', tmTrainingMethodFormViewService.factory);

export default tmTrainingMethodFormView;