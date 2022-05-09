'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupToCommonRelationComponent from './partGroupToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import partGroupToCommonRelationDomain from './partGroupToCommonRelation.domain';
import partGroupToCommonRelationService from './partGroupToCommonRelation.svc';
import partGroupToCommonQuery from './partGroupToCommonQuery/partGroupToCommonQuery';
import partGroupToCommonList from './partGroupToCommonList/partGroupToCommonList';
import partGroupToCommonCriteria from './partGroupToCommonCriteria/partGroupToCommonCriteria';

import 'angular-ui-sortable';

let partGroupToCommonRelation = angular.module( 'app.partgrouptocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    partGroupToCommonQuery.name,
    partGroupToCommonList.name,
    partGroupToCommonCriteria.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.partgrouptocommonrelation', {
                "abstract": true,
                "url":      '/partgrouptocommonrelation',
                "template": '<partgrouptocommonrelation></partgrouptocommonrelation>'
            } );
    } )
    .directive( 'partgrouptocommonrelation', partGroupToCommonRelationComponent )
    .factory( 'partgrouptocommonrelationdomain', partGroupToCommonRelationDomain.factory )
    .factory( 'partgrouptocommonrelationservice', partGroupToCommonRelationService.factory );
export default partGroupToCommonRelation;