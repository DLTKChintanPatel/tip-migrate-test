'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipCommonCriteriaService from '../../../ipInspect/ipCommonCriteria/ipCommonCriteria.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

import controller from '../../../ipInspect/ipCommonCriteria/ipCommonCriteria.controller';
import domain from '../../../ipInspect/ipCommonCriteria/ipCommonCriteria.domain';
import template from '../../../ipInspect/ipCommonCriteria/ipCommonCriteria.html!text';

let ipCommonCriteriaComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipCommonCriteria = angular.module( 'sfeipcommoncriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'programfindform', 'loginidfindform',
    'partnumberfindform', 'commodityfindform', 'partgroupfindform', 'productgroupfindform',
    'productsubgroupfindform', 'customerfindform', 'workorderfindform', 'workcenterfindform',
    'projectfindform', 'contractfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria', {
                "url":      '/sfeipcommoncriteria',
                "template": '<sfeipcommoncriteria></sfeipcommoncriteria>'
            } );
    } )
    .directive( 'sfeipcommoncriteria', ipCommonCriteriaComponent )
    .factory('ipcommoncriteriadomain', domain.factory)
    .factory( 'ipCommonCriteriaService', ipCommonCriteriaService.factory );

export default ipCommonCriteria;