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

import controller from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaReviewApproval/ipCommonCriteriaReviewApproval.controller';
import template from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaReviewApproval/ipCommonCriteriaReviewApproval.html!text';

let ipCommonCriteriaReviewApprovalComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipCommonCriteriaReviewApproval = angular.module( 'sfeipcommoncriteriareviewapproval', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria.sfeipcommoncriteriareviewapproval', {
                "url":      '/sfeipcommoncriteriareviewapproval',
                "template": '<sfeipcommoncriteriareviewapproval></sfeipcommoncriteriareviewapproval>'
            } );
    } )
    .directive( 'sfeipcommoncriteriareviewapproval', ipCommonCriteriaReviewApprovalComponent );

export default ipCommonCriteriaReviewApproval;