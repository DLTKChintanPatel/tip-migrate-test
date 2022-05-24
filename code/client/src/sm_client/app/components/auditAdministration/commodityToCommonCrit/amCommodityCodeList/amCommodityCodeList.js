// LINT_TAG 6C31A0CB197D91AFF60C614247F50DAFDF38B21118A2BEB0D1061891D0D2963F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amCommodityCodeListComponent from './amCommodityCodeList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
