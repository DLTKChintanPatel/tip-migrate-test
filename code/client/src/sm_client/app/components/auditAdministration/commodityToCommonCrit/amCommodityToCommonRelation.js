// LINT_TAG D827C4BCF9187D60CBF8C22F3B7597269F2DF7767F9E0901E54AC4E86ABFEE58
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amCommodityToCommonRelationComponent from './amCommodityToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amCommodityToCommonRelationDomain from './amCommodityToCommonRelation.domain';
import amCommodityToCommonRelationService from './amCommodityToCommonRelation.svc';
import amCommodityQuery from './amCommodityQuery/amCommodityQuery';
import amCommodityCodeList from './amCommodityCodeList/amCommodityCodeList';
import amCommodityToCommonCrit from './amCommodityToCommonCrit/amCommodityToCommonCrit';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';

import 'angular-ui-sortable';

let amCommodityToCommonRelation = angular.module( 'app.amcommoditytocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    amCommodityQuery.name,
    amCommodityCodeList.name,
    amCommodityToCommonCrit.name,
    commonCriteriaFindForm.name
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