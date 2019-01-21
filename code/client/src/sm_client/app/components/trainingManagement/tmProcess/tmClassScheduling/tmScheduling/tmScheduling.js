// LINT_TAG 561C83D9A5C0E6D628EFF70109487D972EC50DE8D966A857140719C943A752DA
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
