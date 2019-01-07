// LINT_TAG 5FA293379B34E1E2036548F599423CBFE63B2EA914B8059507A61F9E116697DE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmTrainingMethodQueryComponent from './tmTrainingMethodQuery.component';
import tmTrainingMethodQueryService from './tmTrainingMethodQuery.svc';

let tmTrainingMethodQuery = angular.module('tmTrainingMethodQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmtrainingmethod.tmtrainingmethodquery', {
                url: '/tmtrainingmethodquery',
                template: '<tmtrainingmethodquery></tmtrainingmethodquery>'
            });
    })
.directive('tmtrainingmethodquery', tmTrainingMethodQueryComponent)
.factory('tmTrainingMethodQueryService', tmTrainingMethodQueryService.factory);

export default tmTrainingMethodQuery;