// LINT_TAG BF8852F67731C9FA58C9DC6A74C31837A0A2ECAAFAEB985B17FA7FBD956D567
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmTrainingTypeListComponent from './tmTrainingTypeList.component';
import tmTrainingTypeListService from './tmTrainingTypeList.svc';

let tmTrainingTypeList = angular.module('tmTrainingTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmtrainingtype.tmtrainingtypelist', {
                url: '/tmtrainingtypelist',
                template: '<tmtrainingtypelist></tmtrainingtypelist>'
            });
    })
.directive('tmtrainingtypelist', tmTrainingTypeListComponent)
.factory('tmTrainingTypeListService', tmTrainingTypeListService.factory);

export default tmTrainingTypeList;