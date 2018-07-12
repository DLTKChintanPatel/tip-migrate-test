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

import controller from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaQuery/ipCommonCriteriaQuery.controller';
import template from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaQuery/ipCommonCriteriaQuery.html!text';

let ipCommonCriteriaQueryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipCommonCriteriaQuery = angular.module( 'sfeipcommoncriteriaquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria.sfeipcommoncriteriaquery', {
                "url":      '/sfeipcommoncriteriaquery',
                "template": '<sfeipcommoncriteriaquery></sfeipcommoncriteriaquery>'
            } );
    } )
    .directive( 'sfeipcommoncriteriaquery', ipCommonCriteriaQueryComponent );

export default ipCommonCriteriaQuery;