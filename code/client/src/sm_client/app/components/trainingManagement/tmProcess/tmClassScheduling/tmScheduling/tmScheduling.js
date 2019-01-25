// LINT_TAG 48E59554A991DA4EE769A5F5395D3C78C5949145E5908987F5CCD770ED3EA1C9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmClassSchedulingComponent from './tmScheduling.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmSchedulingService from './tmScheduling.svc';
import 'angular-ui-sortable';
import Grid from './../../../../grid/grid';

let tmScheduling = angular.module('tmscheduling', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmclassscheduling.tmscheduling', {
                url: '/tmscheduling',
                template: '<tmscheduling></tmscheduling>'
            });
    })
.directive('tmscheduling', tmClassSchedulingComponent)
.factory('tmSchedulingService', tmSchedulingService.factory);

export default tmScheduling;
