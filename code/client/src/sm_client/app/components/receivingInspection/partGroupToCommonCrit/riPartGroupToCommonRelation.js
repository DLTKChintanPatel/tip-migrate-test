// LINT_TAG BB56AAFCCFA7DCEF2B7FFB5994B209ECD0D6BE94377FB3ED774F773D329AF7F3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPartGroupToCommonRelationComponent from './riPartGroupToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPartGroupToCommonRelationDomain from './riPartGroupToCommonRelation.domain';
import riPartGroupToCommonRelationService from './riPartGroupToCommonRelation.svc';
import riPartGroupList from './riPartGroupList/riPartGroupList';
import riPartGroupQuery from './riPartGroupQuery/riPartGroupQuery';
import riPartGroupToCommonCrit from './riPartGroupToCommonCrit/riPartGroupToCommonCrit';

import 'angular-ui-sortable';

let riPartGroupToCommonRelation = angular.module( 'app.ripartgrouptocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    riPartGroupQuery.name,
    riPartGroupList.name,
    riPartGroupToCommonCrit.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ripartgrouptocommonrelation', {
                "abstract": true,
                "url":      '/ripartgrouptocommonrelation',
                "template": '<ripartgrouptocommonrelation></ripartgrouptocommonrelation>'
            } );
    } )
    .directive( 'ripartgrouptocommonrelation', riPartGroupToCommonRelationComponent )
    .factory( 'ripartgrouptocommonrelationdomain', riPartGroupToCommonRelationDomain.factory )
    .factory( 'ripartgrouptocommonrelationservice', riPartGroupToCommonRelationService.factory );
export default riPartGroupToCommonRelation;