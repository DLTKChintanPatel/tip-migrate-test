'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificCalibrationQueryComponent from './specificCalibrationQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import specificCalibrationQueryService from './specificCalibrationQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let specificCalibrationQuery = angular.module('specificcalibrationquery', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcalibration.specificcalibrationquery', {
                url: '/specificcalibrationquery',
                template: '<specificcalibrationquery></specificcalibrationquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('specificcalibrationquery', specificCalibrationQueryComponent)
.factory('specificCalibrationQueryService', specificCalibrationQueryService.factory);

export default specificCalibrationQuery;
