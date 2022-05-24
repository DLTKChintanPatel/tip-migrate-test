// LINT_TAG 27DAD49FD691D77D8320367A55970294F2FC853742E606638B5C65B9FA427972
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCommodityQueryComponent from './riCommodityQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
