// LINT_TAG BAD861E927EC543376A9648E3119A9EB707A18245A52B8E3CDEFA0E2A2A8BF46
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
