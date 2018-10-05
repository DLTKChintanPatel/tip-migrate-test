// LINT_TAG 5B7E1453FC7758A52BE277F8E2BA010898FF26C930C96857D6D048B2912E6282
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workOrderTypeComponent from './workOrderType.component';
import 'angular-sanitize';
import workOrderTypeService from './workOrderType.svc';
import workOrderTypeQuery from './workOrderTypeQuery/workOrderTypeQuery';
import workOrderTypeList from './workOrderTypeList/workOrderTypeList';
import workOrderTypeFormView from './workOrderTypeFormView/workOrderTypeFormView';
import workOrderTypeDomain from './workOrderType.domain';

import 'angular-ui-sortable';

let workOrderType = angular.module('workordertype', [
    'ui.router',
    'ui.bootstrap',
    workOrderTypeQuery.name,
    workOrderTypeList.name,
    workOrderTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workordertype', {
                abstract: false,
                url: '/workordertype',
                params: {
                    accessType: null,
                },
                template: '<workordertype></workordertype>'
            });
    })
.directive('workordertype', workOrderTypeComponent)
.factory('workordertypedomain', workOrderTypeDomain.factory)
.factory('workordertypeservice', workOrderTypeService.factory)
export default workOrderType;