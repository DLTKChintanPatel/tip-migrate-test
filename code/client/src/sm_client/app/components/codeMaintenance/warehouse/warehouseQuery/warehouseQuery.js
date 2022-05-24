// LINT_TAG E088ECBC64C47CD5147B3A0177FB9008AC673A3E4366529CA4E8028BF1332082
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import warehouseQueryComponent from './warehouseQuery.component';
import warehouseQueryService from './warehouseQuery.svc';
import locationCodeFindForm from '../../../common/locationFindForm/locationFindForm';
let warehouseQuery = angular.module('warehouseQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    locationCodeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.warehouse.warehousequery', {
                url: '/warehousequery',
                template: '<warehousequery></warehousequery>'
            });
    })
.directive('warehousequery', warehouseQueryComponent)
.factory('warehouseQueryService', warehouseQueryService.factory);

export default warehouseQuery;