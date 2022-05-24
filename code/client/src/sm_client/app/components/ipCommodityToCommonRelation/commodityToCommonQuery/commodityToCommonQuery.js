// LINT_TAG 42A0380133876DAA70FACC65E593EA40442959E806BF618CF66FCB84ECA91DA8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityToCommonQueryComponent from './commodityToCommonQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import commodityToCommonQueryService from './commodityToCommonQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';

let commodityToCommonQuery = angular.module('commoditytocommonquery', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'commodityfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipcommoditytocommonrelation.commoditytocommonquery', {
                url: '/commoditytocommonquery',
                template: '<commoditytocommonquery></commoditytocommonquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('commoditytocommonquery', commodityToCommonQueryComponent)
.factory('commodityToCommonQueryService', commodityToCommonQueryService.factory);

export default commodityToCommonQuery;