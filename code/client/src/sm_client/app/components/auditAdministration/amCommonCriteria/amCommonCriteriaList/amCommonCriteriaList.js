// LINT_TAG 5A7388626316D94547D2D9FDC981FA51C999680D5DF8AA35CBB6412FE5127F6D
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amCommonCriteriaListComponent from './amCommonCriteriaList.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let AmCommonCriteriaList = angular.module( 'amcommoncriterialist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amcommoncriteria.amcommoncriterialist', {
                "url":      '/amcommoncriterialist',
                "template": '<amcommoncriterialist></amcommoncriterialist>'
            } );
    } )
    .directive('amcommoncriterialist', amCommonCriteriaListComponent);

export default AmCommonCriteriaList;