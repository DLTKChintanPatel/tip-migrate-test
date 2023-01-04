// LINT_TAG 1976410F82A9DCCEC3FAAF98CC50DB9D93A73282970A68D1C88EB49D160BCB93
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import amCommonCriteriaDetailComponent from './amCommonCriteriaDetail.component';
import amCommonCriteriaDetailService from './amCommonCriteriaDetail.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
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