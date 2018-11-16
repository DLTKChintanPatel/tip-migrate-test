'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipCommonCriteriaQueryComponent from './ipCommonCriteriaQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let IpCommonCriteriaQuery = angular.module( 'ipcommoncriteriaquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipcommoncriteria.ipcommoncriteriaquery', {
                "url":      '/ipcommoncriteriaquery',
                "template": '<ipcommoncriteriaquery></ipcommoncriteriaquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive('ipcommoncriteriaquery', ipCommonCriteriaQueryComponent)

export default IpCommonCriteriaQuery;