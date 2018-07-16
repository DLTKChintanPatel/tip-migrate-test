'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import TipqaUi from '../../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../../common/adminUiDrawer/adminUiDrawer';
import ipCommonCriteriaListService from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaList/ipCommonCriteriaList.svc';
import controller from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaList/ipCommonCriteriaList.controller';
import template from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaList/ipCommonCriteriaList.html!text';

let ipCommonCriteriaListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipCommonCriteriaList = angular.module( 'sfeipcommoncriterialist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria.sfeipcommoncriterialist', {
                "url":      '/sfeipcommoncriterialist',
                "template": '<sfeipcommoncriterialist></sfeipcommoncriterialist>'
            } );
    } )
    .directive( 'sfeipcommoncriterialist', ipCommonCriteriaListComponent )
    .factory( 'ipCommonCriteriaListService', ipCommonCriteriaListService.factory );

export default ipCommonCriteriaList;