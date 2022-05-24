'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificCalibrationCriteriaComponent from './specificCalibrationCriteria.component';
import specificCalibrationCriteriaService from './specificCalibrationCriteria.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import openCommonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';

let specificCalibrationCriteria = angular.module('specificcalibrationcriteria', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'commoncriteriafindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcalibration.specificcalibrationcriteria', {
                url: '/specificcalibrationcriteria',
                template: '<specificcalibrationcriteria></specificcalibrationcriteria>'
            });
    })
.directive('specificcalibrationcriteria', specificCalibrationCriteriaComponent)
.factory('specificCalibrationCriteriaService', specificCalibrationCriteriaService.factory);

export default specificCalibrationCriteria;