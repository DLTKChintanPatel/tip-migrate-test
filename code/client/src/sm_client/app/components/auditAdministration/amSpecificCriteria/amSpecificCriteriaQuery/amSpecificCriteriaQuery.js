// LINT_TAG 5635FD0DA3C8049CA8EF0376BBC8DA25F9753EA9B665DA0B5FFD7EADE3BADA8D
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