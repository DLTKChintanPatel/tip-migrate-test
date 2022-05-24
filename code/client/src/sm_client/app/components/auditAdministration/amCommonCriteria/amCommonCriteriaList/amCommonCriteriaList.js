// LINT_TAG 55DB6ECC69D6E399C1E3ABFEFDAAA3374AD60C582FE4EC02F4449C82984C9681
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import amCommonCriteriaListComponent from './amCommonCriteriaList.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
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