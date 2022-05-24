'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import processToCommonRelationComponent from './processToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import processToCommonRelationDomain from './processToCommonRelation.domain';
import processToCommonRelationService from './processToCommonRelation.svc';
import processToCommonQuery from './processToCommonQuery/processToCommonQuery';
import processToCommonList from './processToCommonList/processToCommonList';
import processToCommonCriteria from './processToCommonCriteria/processToCommonCriteria';

import 'angular-ui-sortable';

let processToCommonRelation = angular.module( 'app.processtocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    processToCommonQuery.name,
    processToCommonList.name,
    processToCommonCriteria.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.processtocommonrelation', {
                "abstract": true,
                "url":      '/processtocommonrelation',
                "template": '<processtocommonrelation></processtocommonrelation>'
            } );
    } )
    .directive( 'processtocommonrelation', processToCommonRelationComponent )
    .factory( 'processtocommonrelationdomain', processToCommonRelationDomain.factory )
    .factory( 'processtocommonrelationservice', processToCommonRelationService.factory );
export default processToCommonRelation;