// LINT_TAG 326E246C2ABEDDD50B14AEC9D76855D0AA94EACD52FB926D8775AE0452F78649
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCommodityCodeListComponent from './riCommodityCodeList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riCommodityCodeListService from './riCommodityCodeList.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let ricommoditycodelist = angular.module('ricommoditycodelist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoditytocommonrelation.ricommoditycodelist', {
                url: '/ricommoditycodelist',
                template: '<ricommoditycodelist></ricommoditycodelist>'
            });
    })
.directive('ricommoditycodelist', riCommodityCodeListComponent)
.factory('riCommodityCodeListService', riCommodityCodeListService.factory);

export default ricommoditycodelist;
