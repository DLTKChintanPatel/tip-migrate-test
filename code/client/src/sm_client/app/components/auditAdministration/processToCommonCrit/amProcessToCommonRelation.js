// LINT_TAG EF15D5B00F645EACA95674660C3AE313C640AE3AF609A4A81AE114126D442013
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amProcessToCommonRelationComponent from './amProcessToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amProcessToCommonRelationDomain from './amProcessToCommonRelation.domain';
import amProcessToCommonRelationService from './amProcessToCommonRelation.svc';
import amProcessCodeList from './amProcessCodeList/amProcessCodeList';
import amProcessQuery from './amProcessQuery/amProcessQuery';
import amProcessToCommonCrit from './amProcessToCommonCrit/amProcessToCommonCrit';

import 'angular-ui-sortable';

let amProcessToCommonRelation = angular.module( 'app.amprocesstocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    amProcessQuery.name,
    amProcessCodeList.name,
    amProcessToCommonCrit.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amprocesstocommonrelation', {
                "abstract": true,
                "url":      '/amprocesstocommonrelation',
                "template": '<amprocesstocommonrelation></amprocesstocommonrelation>'
            } );
    } )
    .directive( 'amprocesstocommonrelation', amProcessToCommonRelationComponent )
    .factory( 'amprocesstocommonrelationdomain', amProcessToCommonRelationDomain.factory )
    .factory( 'amprocesstocommonrelationservice', amProcessToCommonRelationService.factory );
export default amProcessToCommonRelation;