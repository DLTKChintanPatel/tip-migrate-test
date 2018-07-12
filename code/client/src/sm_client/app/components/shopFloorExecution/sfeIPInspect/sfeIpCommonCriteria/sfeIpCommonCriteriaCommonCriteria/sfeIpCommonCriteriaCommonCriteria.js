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

import controller from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaCommonCriteria/ipCommonCriteriaCommonCriteria.controller';
import template from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaCommonCriteria/ipCommonCriteriaCommonCriteria.html!text';

let ipCommonCriteriaCommonCriteriaComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipCommonCriteriaCommonCriteria = angular.module( 'sfeipcommoncriteriacommoncriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria.sfeipcommoncriteriacommoncriteria', {
                "url":      '/sfeipcommoncriteriacommoncriteria',
                "template": '<sfeipcommoncriteriacommoncriteria></sfeipcommoncriteriacommoncriteria>'
            } );
    } )
    .directive( 'sfeipcommoncriteriacommoncriteria', ipCommonCriteriaCommonCriteriaComponent );

export default ipCommonCriteriaCommonCriteria;