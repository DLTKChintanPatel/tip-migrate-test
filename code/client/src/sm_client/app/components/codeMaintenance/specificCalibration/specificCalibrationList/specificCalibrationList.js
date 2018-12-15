'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificCalibrationListComponent from './specificCalibrationList.component';
import specificCalibrationListService from './specificCalibrationList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let specificCalibrationList = angular.module('specificcalibrationlist', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcalibration.specificcalibrationlist', {
                url: '/specificcalibrationlist',
                template: '<specificcalibrationlist></specificcalibrationlist>',
            });
    })
.directive('specificcalibrationlist', specificCalibrationListComponent)
.factory('specificCalibrationListService', specificCalibrationListService.factory);

export default specificCalibrationList;
