// LINT_TAG 502455CEFBAF1F4ED0D6FA90ED1FE57A60596BA671FFCE55B9FF47841CA9BA5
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