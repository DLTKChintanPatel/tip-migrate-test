// LINT_TAG 90EDFADE37838333B0BF0FEF553D1239424C68FB2C36F89B4D3F2025EDDB5BDB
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
import ipCommonCriteriaDetailService from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaDetail/ipCommonCriteriaDetail.svc';

import controller from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaDetail/ipCommonCriteriaDetail.controller';
import template from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaDetail/ipCommonCriteriaDetail.html!text';

let ipCommonCriteriaDetailComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipCommonCriteriaDetail = angular.module( 'sfeipcommoncriteriadetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria.sfeipcommoncriteriadetail', {
                "url":      '/sfeipcommoncriteriadetail',
                "template": '<sfeipcommoncriteriadetail></sfeipcommoncriteriadetail>'
            } );
    } )
    .directive( 'sfeipcommoncriteriadetail', ipCommonCriteriaDetailComponent )
    .factory('ipCommonCriteriaDetailService', ipCommonCriteriaDetailService.factory);;

export default ipCommonCriteriaDetail;