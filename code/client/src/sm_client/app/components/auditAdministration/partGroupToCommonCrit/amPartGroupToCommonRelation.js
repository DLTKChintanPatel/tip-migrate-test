// LINT_TAG E70B5AE316F03E12178B55399B7FCC1ECCBB3BB5C0F09B024AF115AE4AAB21A8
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