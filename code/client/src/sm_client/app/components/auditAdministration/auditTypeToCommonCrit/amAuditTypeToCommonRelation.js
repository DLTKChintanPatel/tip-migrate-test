// LINT_TAG 4AC3E85D790A0B35CC51CCBCBCA299948E1A74BD220F2BF1952AF61CBA3D16F6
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