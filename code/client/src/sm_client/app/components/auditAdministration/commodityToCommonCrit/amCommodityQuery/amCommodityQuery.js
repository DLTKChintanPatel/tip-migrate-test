// LINT_TAG CA0F6E003A77BE7B5D1C43505BEF7CE278650FEA019CB2ECA169C63F7DE54EE4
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
