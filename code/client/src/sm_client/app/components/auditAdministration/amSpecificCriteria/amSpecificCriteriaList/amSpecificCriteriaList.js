// LINT_TAG 8D02BB10FEF27E35DD7D30065090457B56F88500E9E8887FA3EA197CF9E8C1DC
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amSpecificCriteriaListComponent from './amSpecificCriteriaList.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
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