// LINT_TAG 524717A77EFB42312DDB73647E01BF7CD9154373BA8625475CEC12F36E2445C2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmTrainingMethodListComponent from './tmTrainingMethodList.component';
import tmTrainingMethodListService from './tmTrainingMethodList.svc';

let tmTrainingMethodList = angular.module('tmTrainingMethodList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmtrainingmethod.tmtrainingmethodlist', {
                url: '/tmtrainingmethodlist',
                template: '<tmtrainingmethodlist></tmtrainingmethodlist>'
            });
    })
.directive('tmtrainingmethodlist', tmTrainingMethodListComponent)
.factory('tmTrainingMethodListService', tmTrainingMethodListService.factory);

export default tmTrainingMethodList;