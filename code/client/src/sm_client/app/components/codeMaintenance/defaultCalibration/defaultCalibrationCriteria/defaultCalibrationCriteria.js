'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import defaultCalibrationCriteriaComponent from './defaultCalibrationCriteria.component';
import defaultCalibrationCriteriaService from './defaultCalibrationCriteria.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import openCommonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';

let defaultCalibrationCriteria = angular.module('defaultcalibrationcriteria', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'commoncriteriafindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.defaultcalibration.defaultcalibrationcriteria', {
                url: '/defaultcalibrationcriteria',
                template: '<defaultcalibrationcriteria></defaultcalibrationcriteria>'
            });
    })
.directive('defaultcalibrationcriteria', defaultCalibrationCriteriaComponent)
.factory('defaultCalibrationCriteriaService', defaultCalibrationCriteriaService.factory);

export default defaultCalibrationCriteria;