// LINT_TAG F5F3D59634BF0009C1CBA9A903B4635E5F092753E64CA59A2006423C049413C4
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