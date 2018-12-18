// LINT_TAG 610BAAA9D9C6444ACAFA5DC02CE12458DB98309C1FB04DA3F0F61441A525C970
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipCommonCriteriaDetailComponent from './ipCommonCriteriaDetail.component';
import ipCommonCriteriaDetailService from './ipCommonCriteriaDetail.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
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