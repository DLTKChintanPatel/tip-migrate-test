'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityToCommonListComponent from './commodityToCommonList.component';
import commodityToCommonListService from './commodityToCommonList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';

let commodityToCommonList = angular.module('commoditytocommonlist', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipcommoditytocommonrelation.commoditytocommonlist', {
                url: '/commoditytocommonlist',
                template: '<commoditytocommonlist></commoditytocommonlist>',
            });
    })
.directive('commoditytocommonlist', commodityToCommonListComponent)
.factory('commodityToCommonListService', commodityToCommonListService.factory);

export default commodityToCommonList;