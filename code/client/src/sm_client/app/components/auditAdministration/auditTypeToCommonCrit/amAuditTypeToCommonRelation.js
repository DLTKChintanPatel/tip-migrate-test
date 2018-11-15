// LINT_TAG 2DAA08553E1A88B6B08040D4694923ECAD1BD650F76AA11431A4B648F5B5ECAB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amAuditTypeToCommonRelationComponent from './amAuditTypeToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amAuditTypeToCommonRelationDomain from './amAuditTypeToCommonRelation.domain';
import amAuditTypeToCommonRelationService from './amAuditTypeToCommonRelation.svc';
import amAuditTypeList from './amAuditTypeList/amAuditTypeList';
import amAuditTypeQuery from './amAuditTypeQuery/amAuditTypeQuery';
import amAuditTypeToCommonCrit from './amAuditTypeToCommonCrit/amAuditTypeToCommonCrit';

import 'angular-ui-sortable';

let amAuditTypeToCommonRelation = angular.module( 'app.amaudittypetocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    amAuditTypeQuery.name,
    amAuditTypeList.name,
    amAuditTypeToCommonCrit.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amaudittypetocommonrelation', {
                "abstract": true,
                "url":      '/amaudittypetocommonrelation',
                "template": '<amaudittypetocommonrelation></amaudittypetocommonrelation>'
            } );
    } )
    .directive( 'amaudittypetocommonrelation', amAuditTypeToCommonRelationComponent )
    .factory( 'amaudittypetocommonrelationdomain', amAuditTypeToCommonRelationDomain.factory )
    .factory( 'amaudittypetocommonrelationservice', amAuditTypeToCommonRelationService.factory );
export default amAuditTypeToCommonRelation;