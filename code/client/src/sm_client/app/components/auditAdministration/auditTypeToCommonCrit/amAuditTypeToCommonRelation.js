// LINT_TAG E13912142D50528FDC30E830641F0D5515570D6B5E8490C625F43360B8FBDFA2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amAuditTypeToCommonRelationComponent from './amAuditTypeToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amAuditTypeToCommonRelationDomain from './amAuditTypeToCommonRelation.domain';
import amAuditTypeToCommonRelationService from './amAuditTypeToCommonRelation.svc';
import amAuditTypeList from './amAuditTypeList/amAuditTypeList';
import amAuditTypeQuery from './amAuditTypeQuery/amAuditTypeQuery';
import amAuditTypeToCommonCrit from './amAuditTypeToCommonCrit/amAuditTypeToCommonCrit';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';

import 'angular-ui-sortable';

let amAuditTypeToCommonRelation = angular.module( 'app.amaudittypetocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    amAuditTypeQuery.name,
    amAuditTypeList.name,
    amAuditTypeToCommonCrit.name,
    commonCriteriaFindForm.name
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