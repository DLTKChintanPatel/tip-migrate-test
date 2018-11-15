// LINT_TAG E57C6AF916FF77C220B5282B234201CBF47B14123E6F6EE05929252059591155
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
