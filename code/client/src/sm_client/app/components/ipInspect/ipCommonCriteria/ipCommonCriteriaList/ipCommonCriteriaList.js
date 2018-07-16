'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipCommonCriteriaListComponent from './ipCommonCriteriaList.component';
import ipCommonCriteriaListService from './ipCommonCriteriaList.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let IpCommonCriteriaList = angular.module( 'ipcommoncriterialist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipinspect.ipcommoncriteria.ipcommoncriterialist', {
                "url":      '/ipcommoncriterialist',
                "template": '<ipcommoncriterialist></ipcommoncriterialist>'
            } );
    } )
    .directive('ipcommoncriterialist', ipCommonCriteriaListComponent)
    .factory( 'ipCommonCriteriaListService', ipCommonCriteriaListService.factory );

export default IpCommonCriteriaList;