// LINT_TAG 569398181352CE7D643317B497677CBD38DFC6AF15A7514226C3C2E00B34D296
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCommodityToCommonRelationComponent from './riCommodityToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riCommodityToCommonRelationDomain from './riCommodityToCommonRelation.domain';
import riCommodityToCommonRelationService from './riCommodityToCommonRelation.svc';
import riCommodityQuery from './riCommodityQuery/riCommodityQuery';
import riCommodityCodeList from './riCommodityCodeList/riCommodityCodeList';
import riCommodityToCommonCrit from './riCommodityToCommonCrit/riCommodityToCommonCrit';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';

import 'angular-ui-sortable';

let riCommodityToCommonRelation = angular.module( 'app.ricommoditytocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    riCommodityQuery.name,
    riCommodityCodeList.name,
    riCommodityToCommonCrit.name,
    commonCriteriaFindForm.name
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