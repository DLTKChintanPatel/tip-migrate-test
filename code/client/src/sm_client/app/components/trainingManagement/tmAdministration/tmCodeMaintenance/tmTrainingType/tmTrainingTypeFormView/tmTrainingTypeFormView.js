// LINT_TAG D7EB3F280F62DA3A790478309BB15FBA2F58725BBBD10CBB94199EF125ACD965
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmTrainingTypeFormViewComponent from './tmTrainingTypeFormView.component';
import tmTrainingTypeFormViewService from './tmTrainingTypeFormView.svc';

let tmTrainingTypeFormView = angular.module('tmTrainingTypeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmtrainingtype.tmtrainingtypeformview', {
                url: '/tmtrainingtypeformview',
                template: '<tmtrainingtypeformview></tmtrainingtypeformview>'
            });
    })
.directive('tmtrainingtypeformview', tmTrainingTypeFormViewComponent)
.factory('tmTrainingTypeFormViewService', tmTrainingTypeFormViewService.factory);

export default tmTrainingTypeFormView;