// LINT_TAG 9B8A78FE2EB65CE2A41A221F4FEE896D14C3F5FC30B7733838A00F0E2870E917
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCommodityQueryComponent from './riCommodityQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCommodityQueryService from './riCommodityQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let ricommodityquery = angular.module('ricommodityquery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoditytocommonrelation.ricommodityquery', {
                url: '/ricommodityquery',
                template: '<ricommodityquery></ricommodityquery>'
            });
    })
.directive('ricommodityquery', riCommodityQueryComponent)
.factory('riCommodityQueryService', riCommodityQueryService.factory);

export default ricommodityquery;
