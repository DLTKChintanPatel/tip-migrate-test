// LINT_TAG 18FDFCB8B66A082B8FF35BAE3A0BDDABEDDB850CBACC6B2C4D199BABA4B7CA26
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workOrderTypeComponent from './workOrderType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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