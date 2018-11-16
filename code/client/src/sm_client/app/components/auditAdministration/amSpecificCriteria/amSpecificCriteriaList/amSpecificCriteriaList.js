// LINT_TAG E2ABD51DAE7C48E22FA02918453E3D9090C88C66BFDE610794B9197122B82670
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