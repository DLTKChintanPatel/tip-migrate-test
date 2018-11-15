// LINT_TAG A78E5035CE996645B1DC5498D5601AA23A3E34F588B23DCB29B93CE9D65ACF9C
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amSpecificCriteriaQueryComponent from './amSpecificCriteriaQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let AmSpecificCriteriaQuery = angular.module( 'amspecificcriteriaquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amspecificcriteria.amspecificcriteriaquery', {
                "url":      '/amspecificcriteriaquery',
                "template": '<amspecificcriteriaquery></amspecificcriteriaquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive('amspecificcriteriaquery', amSpecificCriteriaQueryComponent)

export default AmSpecificCriteriaQuery;