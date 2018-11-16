// LINT_TAG B99A8D240472993BC41FCE4E01D78C4BF87CFE17C1BDE9D25DF8CE5D93B1C9DD
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amSpecificCriteriaDetailComponent from './amSpecificCriteriaDetail.component';
import amSpecificCriteriaDetailService from './amSpecificCriteriaDetail.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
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
