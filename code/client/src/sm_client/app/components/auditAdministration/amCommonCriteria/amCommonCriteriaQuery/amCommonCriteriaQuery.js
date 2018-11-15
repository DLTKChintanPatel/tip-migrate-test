// LINT_TAG ED6FCF4584D31EBAA87C04EC97DBDE71F566A858A507D726BCE578393232FAE8
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amCommonCriteriaQueryComponent from './amCommonCriteriaQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let AmCommonCriteriaQuery = angular.module( 'amcommoncriteriaquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amcommoncriteria.amcommoncriteriaquery', {
                "url":      '/amcommoncriteriaquery',
                "template": '<amcommoncriteriaquery></amcommoncriteriaquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive('amcommoncriteriaquery', amCommonCriteriaQueryComponent)

export default AmCommonCriteriaQuery;