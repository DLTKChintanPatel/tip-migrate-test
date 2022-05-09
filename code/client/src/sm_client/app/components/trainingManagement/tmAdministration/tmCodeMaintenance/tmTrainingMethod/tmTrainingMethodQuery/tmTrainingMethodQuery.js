// LINT_TAG 7349BE3E31714190B3CD88891B1A300C6AE82040794E31025AF383D1D3FE5706
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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