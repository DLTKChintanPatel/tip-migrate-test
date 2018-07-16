'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import workOrderComponent from './workOrder.component';
import workOrderService from './workOrder.svc';

let workOrder = angular.module('workOrder', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.workorder', {
                url: '/workorder',
                template: '<workorder></workorder>'
            });
    })
.directive('workorder', workOrderComponent)
.factory('workOrderService', workOrderService.factory);

export default workOrder;