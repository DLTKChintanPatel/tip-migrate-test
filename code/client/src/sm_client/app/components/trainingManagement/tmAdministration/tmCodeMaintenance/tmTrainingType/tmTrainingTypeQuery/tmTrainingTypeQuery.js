// LINT_TAG 5FA293379B34E1E2036548F599423CBFE63B2EA914B8059507A61F9E116697DE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmTrainingTypeQueryComponent from './tmTrainingTypeQuery.component';
import tmTrainingTypeQueryService from './tmTrainingTypeQuery.svc';

let tmTrainingTypeQuery = angular.module('tmTrainingTypeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmtrainingtype.tmtrainingtypequery', {
                url: '/tmtrainingtypequery',
                template: '<tmtrainingtypequery></tmtrainingtypequery>'
            });
    })
.directive('tmtrainingtypequery', tmTrainingTypeQueryComponent)
.factory('tmTrainingTypeQueryService', tmTrainingTypeQueryService.factory);

export default tmTrainingTypeQuery;