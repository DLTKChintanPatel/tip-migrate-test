// LINT_TAG F46C76B4647784BD6DFEFAA3B8599412D9FC9EC85EC57C5A10A7B334666992A8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riClauseToCommonRelationComponent from './riClauseToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riClauseToCommonRelationDomain from './riClauseToCommonRelation.domain';
import riClauseToCommonRelationService from './riClauseToCommonRelation.svc';
import riClauseQuery from './riClauseQuery/riClauseQuery';
import riClauseIdList from './riClauseIdList/riClauseIdList';
import riClauseToCommonCrit from './riClauseToCommonCrit/riClauseToCommonCrit';

import 'angular-ui-sortable';

let riClauseToCommonRelation = angular.module( 'app.riclausetocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    riClauseQuery.name,
    riClauseIdList.name,
    riClauseToCommonCrit.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.riclausetocommonrelation', {
                "abstract": true,
                "url":      '/riclausetocommonrelation',
                "template": '<riclausetocommonrelation></riclausetocommonrelation>'
            } );
    } )
    .directive( 'riclausetocommonrelation', riClauseToCommonRelationComponent )
    .factory( 'riclausetocommonrelationdomain', riClauseToCommonRelationDomain.factory )
    .factory( 'riclausetocommonrelationservice', riClauseToCommonRelationService.factory );
export default riClauseToCommonRelation;