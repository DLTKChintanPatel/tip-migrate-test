'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificCalibrationComponent from './specificCalibration.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import specificCalibrationDomain from './specificCalibration.domain';
import specificCalibrationService from './specificCalibration.svc';
import specificCalibrationQuery from './specificCalibrationQuery/specificCalibrationQuery';
import specificCalibrationList from './specificCalibrationList/specificCalibrationList';
import specificCalibrationCriteria from './specificCalibrationCriteria/specificCalibrationCriteria';

import 'angular-ui-sortable';

let specificCalibration = angular.module('app.specificcalibration', [
    'ui.router',
    'ui.bootstrap',
    specificCalibrationQuery.name,
    specificCalibrationList.name,
    specificCalibrationCriteria.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcalibration', {
                abstract: true,
                url: '/specificcalibration',
                template: '<specificcalibration></specificcalibration>'
            });
    })
.directive('specificcalibration', specificCalibrationComponent)
.factory('specificcalibrationdomain', specificCalibrationDomain.factory)
.factory('specificcalibrationservice', specificCalibrationService.factory);
export default specificCalibration;