'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificCalibrationCriteriaComponent from './specificCalibrationCriteria.component';
import specificCalibrationCriteriaService from './specificCalibrationCriteria.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
<<<<<<< HEAD
import Grid from '../../grid/grid';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
=======
import Grid from '../../../grid/grid';
import openCommonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1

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