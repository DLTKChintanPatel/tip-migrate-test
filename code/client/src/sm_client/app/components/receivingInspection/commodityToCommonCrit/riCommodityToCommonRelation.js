// LINT_TAG 3DD835A93114FEFED491BAEFDED064BC4A42CBCE49B36B32167C266FD73B6875
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCommodityToCommonRelationComponent from './riCommodityToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCommodityToCommonRelationDomain from './riCommodityToCommonRelation.domain';
import riCommodityToCommonRelationService from './riCommodityToCommonRelation.svc';
import riCommodityQuery from './riCommodityQuery/riCommodityQuery';
import riCommodityCodeList from './riCommodityCodeList/riCommodityCodeList';
import riCommodityToCommonCrit from './riCommodityToCommonCrit/riCommodityToCommonCrit';

import 'angular-ui-sortable';

let riCommodityToCommonRelation = angular.module( 'app.ricommoditytocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    riCommodityQuery.name,
    riCommodityCodeList.name,
    riCommodityToCommonCrit.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ricommoditytocommonrelation', {
                "abstract": true,
                "url":      '/ricommoditytocommonrelation',
                "template": '<ricommoditytocommonrelation></ricommoditytocommonrelation>'
            } );
    } )
    .directive( 'ricommoditytocommonrelation', riCommodityToCommonRelationComponent )
    .factory( 'ricommoditytocommonrelationdomain', riCommodityToCommonRelationDomain.factory )
    .factory( 'ricommoditytocommonrelationservice', riCommodityToCommonRelationService.factory );
export default riCommodityToCommonRelation;