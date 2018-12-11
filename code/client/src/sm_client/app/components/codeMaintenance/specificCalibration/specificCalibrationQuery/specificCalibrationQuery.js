'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
<<<<<<< HEAD
import commodityToCommonQueryComponent from './commodityToCommonQuery.component';
=======
import specificCalibrationQueryComponent from './specificCalibrationQuery.component';
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
<<<<<<< HEAD
import commodityToCommonQueryService from './commodityToCommonQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';

let commodityToCommonQuery = angular.module('commoditytocommonquery', [
=======
import specificCalibrationQueryService from './specificCalibrationQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let specificCalibrationQuery = angular.module('specificcalibrationquery', [
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
<<<<<<< HEAD
            .state('app.ipcommoditytocommonrelation.commoditytocommonquery', {
                url: '/commoditytocommonquery',
                template: '<commoditytocommonquery></commoditytocommonquery>',
=======
            .state('app.specificcalibration.specificcalibrationquery', {
                url: '/specificcalibrationquery',
                template: '<specificcalibrationquery></specificcalibrationquery>',
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
                params: {
                    accessType : null, 
                },
            });
    })
<<<<<<< HEAD
.directive('commoditytocommonquery', commodityToCommonQueryComponent)
.factory('commodityToCommonQueryService', commodityToCommonQueryService.factory);

export default commodityToCommonQuery;
=======
.directive('specificcalibrationquery', specificCalibrationQueryComponent)
.factory('specificCalibrationQueryService', specificCalibrationQueryService.factory);

export default specificCalibrationQuery;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
