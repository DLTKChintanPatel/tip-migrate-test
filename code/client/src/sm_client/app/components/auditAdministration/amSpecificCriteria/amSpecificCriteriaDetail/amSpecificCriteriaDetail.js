// LINT_TAG FD5684F3CEA040B0FDDCDD99A03CC1D308DC076CA02C1CB2F20EF9B3AD81
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import amSpecificCriteriaDetailComponent from './amSpecificCriteriaDetail.component';
import amSpecificCriteriaDetailService from './amSpecificCriteriaDetail.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let AmSpecificCriteriaDetail = angular.module( 'amspecificcriteriadetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amspecificcriteria.amspecificcriteriadetail', {
                "url":      '/amspecificcriteriadetail',
                "template": '<amspecificcriteriadetail></amspecificcriteriadetail>'
            } );
    } )
    .directive( 'amspecificcriteriadetail', amSpecificCriteriaDetailComponent )
    .factory( 'amSpecificCriteriaDetailService', amSpecificCriteriaDetailService.factory );

export default AmSpecificCriteriaDetail;
