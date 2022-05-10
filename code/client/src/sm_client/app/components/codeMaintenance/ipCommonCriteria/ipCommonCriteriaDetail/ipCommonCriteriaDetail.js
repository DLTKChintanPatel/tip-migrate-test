// LINT_TAG D272C076D77C7E793A0761E26EA8C8B06FAD3B8A5E1EA0125C30D3EC84743777
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipCommonCriteriaDetailComponent from './ipCommonCriteriaDetail.component';
import ipCommonCriteriaDetailService from './ipCommonCriteriaDetail.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let IpCommonCriteriaDetail = angular.module( 'ipcommoncriteriadetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipcommoncriteria.ipcommoncriteriadetail', {
                "url":      '/ipcommoncriteriadetail',
                "template": '<ipcommoncriteriadetail></ipcommoncriteriadetail>'
            } );
    } )
    .directive( 'ipcommoncriteriadetail', ipCommonCriteriaDetailComponent )
    .factory( 'ipCommonCriteriaDetailService', ipCommonCriteriaDetailService.factory );

export default IpCommonCriteriaDetail;