// LINT_TAG DE02BEEC6E1D9CB9C31974A1AB9743CDFCEF2FC09C80FAEACCDBFE0B9CD12CE2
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
import commodityFindForm from '../../../common/commodityFindForm/commodityFindForm';

let ricommodityquery = angular.module('ricommodityquery', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',commodityFindForm.name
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
