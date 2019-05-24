// LINT_TAG 73F50C075FAC39A5E0C5EB94DFEAF81117163D3D19C1B660883A8BE6A403FA1E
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
