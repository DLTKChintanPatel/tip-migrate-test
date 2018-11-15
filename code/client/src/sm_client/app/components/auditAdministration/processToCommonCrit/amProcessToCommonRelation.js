// LINT_TAG ED91D1306776BC697A803AC6FC961258689329C0F6C60F8277DB592D3FE0792F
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