// LINT_TAG 3962EDBFF7DB73400CB7A68159A291DB6F38084D8C2D8E6138F24E459A4D80F3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import workOrderComponent from './workOrder.component';
import workOrderService from './workOrder.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let workOrder = angular.module('workOrder', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    'loginidfindform'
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