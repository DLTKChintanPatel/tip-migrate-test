// LINT_TAG 1E640566A4F7BA6B606AC797B2D59BC5C58C327753936CB2432B7FC9E21FB7C6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amCommodityCodeListComponent from './amCommodityCodeList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amCommodityCodeListService from './amCommodityCodeList.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amcommoditycodelist = angular.module('amcommoditycodelist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amcommoditytocommonrelation.amcommoditycodelist', {
                url: '/amcommoditycodelist',
                template: '<amcommoditycodelist></amcommoditycodelist>'
            });
    })
.directive('amcommoditycodelist', amCommodityCodeListComponent)
.factory('amCommodityCodeListService', amCommodityCodeListService.factory);

export default amcommoditycodelist;
