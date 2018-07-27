// LINT_TAG 74E6426032665C54CB4731A3091AF7C01B79A6D58A316A6EE4CA524E6FDBC8C3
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
import sfeIpCommonCriteriaQuery from './sfeIpCommonCriteriaQuery/sfeIpCommonCriteriaQuery';
import sfeIpCommonCriteriaList from './sfeIpCommonCriteriaList/sfeIpCommonCriteriaList';
import sfeIpCommonCriteriaDetail from './sfeIpCommonCriteriaDetail/sfeIpCommonCriteriaDetail';
import sfeIpCommonCriteriaReview from './sfeIpCommonCriteriaReview/sfeIpCommonCriteriaReview';

import controller from '../../../ipInspect/ipCommonCriteria/ipCommonCriteriaState.controller';
import domain from '../../../ipInspect/ipCommonCriteria/ipCommonCriteria.domain';
import template from './sfeIpCommonCriteria.html!text';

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
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    sfeIpCommonCriteriaQuery.name,
    sfeIpCommonCriteriaList.name,
    sfeIpCommonCriteriaDetail.name,
    sfeIpCommonCriteriaReview.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria', {
                "abstract": true,
                "url":      '/sfeipcommoncriteria',
                "template": '<sfeipcommoncriteria></sfeipcommoncriteria>'
            } );
    } )
    .directive( 'sfeipcommoncriteria', ipCommonCriteriaComponent )
    .factory('ipcommoncriteriadomain', domain.factory)
    .factory( 'ipCommonCriteriaService', ipCommonCriteriaService.factory );

export default ipCommonCriteria;