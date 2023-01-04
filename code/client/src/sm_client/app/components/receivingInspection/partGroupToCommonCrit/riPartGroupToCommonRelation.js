// LINT_TAG DB12D3DEF06193BDA40830A9D67EE30DA0555A5B7039A2FAA973EBFB7F83E2B8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPartGroupToCommonRelationComponent from './riPartGroupToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPartGroupToCommonRelationDomain from './riPartGroupToCommonRelation.domain';
import riPartGroupToCommonRelationService from './riPartGroupToCommonRelation.svc';
import riPartGroupList from './riPartGroupList/riPartGroupList';
import riPartGroupQuery from './riPartGroupQuery/riPartGroupQuery';
import riPartGroupToCommonCrit from './riPartGroupToCommonCrit/riPartGroupToCommonCrit';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';

import 'angular-ui-sortable';

let riPartGroupToCommonRelation = angular.module( 'app.ripartgrouptocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    riPartGroupQuery.name,
    riPartGroupList.name,
    riPartGroupToCommonCrit.name,
    commonCriteriaFindForm.name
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