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
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let IpCommonCriteriaDetail = angular.module( 'ipcommoncriteriadetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipinspect.ipcommoncriteria.ipcommoncriteriadetail', {
                "url":      '/ipcommoncriteriadetail',
                "template": '<ipcommoncriteriadetail></ipcommoncriteriadetail>'
            } );
    } )
    .directive('ipcommoncriteriadetail', ipCommonCriteriaDetailComponent)

export default IpCommonCriteriaDetail;