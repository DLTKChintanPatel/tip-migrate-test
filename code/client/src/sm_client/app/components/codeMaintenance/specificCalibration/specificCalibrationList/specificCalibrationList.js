'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
<<<<<<< HEAD
import commodityToCommonListComponent from './commodityToCommonList.component';
import commodityToCommonListService from './commodityToCommonList.svc';
=======
import specificCalibrationListComponent from './specificCalibrationList.component';
import specificCalibrationListService from './specificCalibrationList.svc';
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
<<<<<<< HEAD
import Grid from '../../grid/grid';

let commodityToCommonList = angular.module('commoditytocommonlist', [
=======
import Grid from '../../../grid/grid';

let specificCalibrationList = angular.module('specificcalibrationlist', [
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
<<<<<<< HEAD
            .state('app.ipcommoditytocommonrelation.commoditytocommonlist', {
                url: '/commoditytocommonlist',
                template: '<commoditytocommonlist></commoditytocommonlist>',
            });
    })
.directive('commoditytocommonlist', commodityToCommonListComponent)
.factory('commodityToCommonListService', commodityToCommonListService.factory);

export default commodityToCommonList;
=======
            .state('app.specificcalibration.specificcalibrationlist', {
                url: '/specificcalibrationlist',
                template: '<specificcalibrationlist></specificcalibrationlist>',
            });
    })
.directive('specificcalibrationlist', specificCalibrationListComponent)
.factory('specificCalibrationListService', specificCalibrationListService.factory);

export default specificCalibrationList;
>>>>>>> 84618139789b020c1db1866921ccd673a48440d1
