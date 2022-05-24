// LINT_TAG 98C21DC0D2FB089FA14F07994784F9E8E2426171AF7BD1F208C800FA418037F8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import warehouseComponent from './warehouse.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import warehouseQuery from './warehouseQuery/warehouseQuery';
import warehouseList from './warehouseList/warehouseList';
import warehouseFormView from './warehouseFormView/warehouseFormView';
import warehousePartNumber from './warehousePartNumber/warehousePartNumber';
import warehouseService from './warehouse.svc';
import warehouseDomain from './warehouse.domain';
import messageDialogboxService from './../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';
let warehouse = angular.module('warehouse', [
    'ui.router',
    'ui.bootstrap',
    warehouseQuery.name,
    warehouseList.name,
    warehouseFormView.name,
    warehousePartNumber.name,
    messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.warehouse', {
                abstract: true,
                url: '/warehouse',
                template: '<warehouse></warehouse>'
            });
    })
    .directive('warehouse', warehouseComponent)
    .factory('warehouseDomain', warehouseDomain.factory)
    .factory('warehouseService', warehouseService.factory)
export default warehouse;
