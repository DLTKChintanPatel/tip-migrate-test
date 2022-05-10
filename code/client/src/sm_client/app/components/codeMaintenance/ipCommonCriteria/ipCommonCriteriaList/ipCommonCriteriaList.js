'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipCommonCriteriaListComponent from './ipCommonCriteriaList.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let IpCommonCriteriaList = angular.module( 'ipcommoncriterialist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipcommoncriteria.ipcommoncriterialist', {
                "url":      '/ipcommoncriterialist',
                "template": '<ipcommoncriterialist></ipcommoncriterialist>'
            } );
    } )
    .directive('ipcommoncriterialist', ipCommonCriteriaListComponent);

export default IpCommonCriteriaList;