// LINT_TAG C4E7FDE7344C4CB527267C456D0CE99BBE22A83C9F452D333B5AA61D5A62CAC3
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import amSpecificCriteriaListComponent from './amSpecificCriteriaList.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let AmSpecificCriteriaList = angular.module( 'amspecificcriterialist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amspecificcriteria.amspecificcriterialist', {
                "url":      '/amspecificcriterialist',
                "template": '<amspecificcriterialist></amspecificcriterialist>'
            } );
    } )
    .directive('amspecificcriterialist', amSpecificCriteriaListComponent);

export default AmSpecificCriteriaList;