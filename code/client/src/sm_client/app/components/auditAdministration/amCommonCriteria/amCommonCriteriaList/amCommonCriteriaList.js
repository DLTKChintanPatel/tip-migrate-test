// LINT_TAG D8674896E50DDC0DBC5A0980DDA5BCF07699186C35DE347F2BBB513791259CB8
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