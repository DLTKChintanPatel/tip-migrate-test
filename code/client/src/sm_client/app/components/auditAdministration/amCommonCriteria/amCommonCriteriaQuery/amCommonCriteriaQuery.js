// LINT_TAG B5A19BB6A07A011EC5E13BC55698266A2B6148DD115D3E4A3F11E3248372112D
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import amCommonCriteriaQueryComponent from './amCommonCriteriaQuery.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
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