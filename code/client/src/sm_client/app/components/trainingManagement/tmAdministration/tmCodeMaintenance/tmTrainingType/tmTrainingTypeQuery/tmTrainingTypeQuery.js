// LINT_TAG 62666F9994A6B783D025E8F49443744B770D2D472C04C7F5DF3BD662ECBDC8B3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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