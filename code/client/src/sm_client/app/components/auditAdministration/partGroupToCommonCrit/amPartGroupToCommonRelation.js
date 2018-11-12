// LINT_TAG BB4B3D7DB73823B0233F8E2C1CFCC5988383C4FF036308D7D8389DD84AF0577E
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