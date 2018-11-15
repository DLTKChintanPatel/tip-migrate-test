// LINT_TAG E5FC806F14C2B523CE6DC74D459B6B97980F912F29765E2415EC03D2F16520BA
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amCommonCriteriaDetailComponent from './amCommonCriteriaDetail.component';
import amCommonCriteriaDetailService from './amCommonCriteriaDetail.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let AmCommonCriteriaDetail = angular.module( 'amcommoncriteriadetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amcommoncriteria.amcommoncriteriadetail', {
                "url":      '/amcommoncriteriadetail',
                "template": '<amcommoncriteriadetail></amcommoncriteriadetail>'
            } );
    } )
    .directive( 'amcommoncriteriadetail', amCommonCriteriaDetailComponent )
    .factory( 'amCommonCriteriaDetailService', amCommonCriteriaDetailService.factory );

export default AmCommonCriteriaDetail;