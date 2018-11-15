// LINT_TAG DC7E3B70BDB80A5BFCB80929FFC9298302C6CBE1684BED94BEE8FB186ED966D7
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