// LINT_TAG E0A27281546A22345D4443253A08CDD51D8490B2A062DE3073177C4EF770D9A6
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
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', commodityFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoditytocommonrelation.ricommodityquery', {
                "url":      '/ricommodityquery',
                "template": '<ricommodityquery></ricommodityquery>',
                "params":   {
                    "accessType": null
                }
            });
    })
    .directive('ricommodityquery', riCommodityQueryComponent)
    .factory('riCommodityQueryService', riCommodityQueryService.factory);

export default ricommodityquery;
