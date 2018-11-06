// LINT_TAG CC6AC9F674AD3C161B7F8E864DB01A64FE70A5EA0D349FF1E265941754D81A16
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amCommodityToCommonRelationComponent from './amCommodityToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amCommodityToCommonRelationDomain from './amCommodityToCommonRelation.domain';
import amCommodityToCommonRelationService from './amCommodityToCommonRelation.svc';
import amCommodityQuery from './amCommodityQuery/amCommodityQuery';
import amCommodityCodeList from './amCommodityCodeList/amCommodityCodeList';
import amCommodityToCommonCrit from './amCommodityToCommonCrit/amCommodityToCommonCrit';

import 'angular-ui-sortable';

let amCommodityToCommonRelation = angular.module( 'app.amcommoditytocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    amCommodityQuery.name,
    amCommodityCodeList.name,
    amCommodityToCommonCrit.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amcommoditytocommonrelation', {
                "abstract": true,
                "url":      '/amcommoditytocommonrelation',
                "template": '<amcommoditytocommonrelation></amcommoditytocommonrelation>'
            } );
    } )
    .directive( 'amcommoditytocommonrelation', amCommodityToCommonRelationComponent )
    .factory( 'amcommoditytocommonrelationdomain', amCommodityToCommonRelationDomain.factory )
    .factory( 'amcommoditytocommonrelationservice', amCommodityToCommonRelationService.factory );
export default amCommodityToCommonRelation;