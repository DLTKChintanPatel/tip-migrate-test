'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ipCommodityToCommonRelationComponent from './ipCommodityToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import ipCommodityToCommonRelationDomain from './ipCommodityToCommonRelation.domain';
import ipCommodityToCommonRelationService from './ipCommodityToCommonRelation.svc';
import commodityToCommonQuery from './commodityToCommonQuery/commodityToCommonQuery';
import commodityToCommonList from './commodityToCommonList/commodityToCommonList';
import commodityToCommonCriteria from './commodityToCommonCriteria/commodityToCommonCriteria';

import 'angular-ui-sortable';

let ipCommodityToCommonRelation = angular.module('app.ipcommoditytocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    commodityToCommonQuery.name,
    commodityToCommonList.name,
    commodityToCommonCriteria.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipcommoditytocommonrelation', {
                abstract: true,
                url: '/ipcommoditytocommonrelation',
                template: '<ipcommoditytocommonrelation></ipcommoditytocommonrelation>'
            });
    })
.directive('ipcommoditytocommonrelation', ipCommodityToCommonRelationComponent)
.factory('ipcommoditytocommonrelationdomain', ipCommodityToCommonRelationDomain.factory)
.factory('ipcommoditytocommonrelationservice', ipCommodityToCommonRelationService.factory);
export default ipCommodityToCommonRelation;