// LINT_TAG F67F8A802F791F871CC31ED16F97C1E21468286C752A213839E2371E9FCF25E7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPartGroupToCommonRelationComponent from './amPartGroupToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amPartGroupToCommonRelationDomain from './amPartGroupToCommonRelation.domain';
import amPartGroupToCommonRelationService from './amPartGroupToCommonRelation.svc';
import amPartGroupList from './amPartGroupList/amPartGroupList';
import amPartGroupQuery from './amPartGroupQuery/amPartGroupQuery';
import amPartGroupToCommonCrit from './amPartGroupToCommonCrit/amPartGroupToCommonCrit';

import 'angular-ui-sortable';

let amPartGroupToCommonRelation = angular.module( 'app.ampartgrouptocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    amPartGroupQuery.name,
    amPartGroupList.name,
    amPartGroupToCommonCrit.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ampartgrouptocommonrelation', {
                "abstract": true,
                "url":      '/ampartgrouptocommonrelation',
                "template": '<ampartgrouptocommonrelation></ampartgrouptocommonrelation>'
            } );
    } )
    .directive( 'ampartgrouptocommonrelation', amPartGroupToCommonRelationComponent )
    .factory( 'ampartgrouptocommonrelationdomain', amPartGroupToCommonRelationDomain.factory )
    .factory( 'ampartgrouptocommonrelationservice', amPartGroupToCommonRelationService.factory );
export default amPartGroupToCommonRelation;