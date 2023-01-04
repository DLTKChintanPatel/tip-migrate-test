// LINT_TAG 162DBCF0CAEB3FAD1C1558B486C9241C5C00EF300EA17BA8C6D6DE6DE1435184
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amCommodityQueryComponent from './amCommodityQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amCommodityQueryService from './amCommodityQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amcommodityquery = angular.module('amcommodityquery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amcommoditytocommonrelation.amcommodityquery', {
                url: '/amcommodityquery',
                template: '<amcommodityquery></amcommodityquery>'
            });
    })
.directive('amcommodityquery', amCommodityQueryComponent)
.factory('amCommodityQueryService', amCommodityQueryService.factory);

export default amcommodityquery;
