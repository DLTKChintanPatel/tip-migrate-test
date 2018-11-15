// LINT_TAG 160E23823966D11F539F49E7014DE93444464A2BBA27F8C5172031620517B798
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amCommodityQueryComponent from './amCommodityQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
