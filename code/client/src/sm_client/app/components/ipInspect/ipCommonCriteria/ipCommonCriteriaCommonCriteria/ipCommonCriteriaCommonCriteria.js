'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipCommonCriteriaCommonCriteriaComponent from './ipCommonCriteriaCommonCriteria.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let IpCommonCriteriaCommonCriteria = angular.module( 'ipcommoncriteriacommoncriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipinspect.ipcommoncriteria.ipcommoncriteriacommoncriteria', {
                "url":      '/ipcommoncriteriacommoncriteria',
                "template": '<ipcommoncriteriacommoncriteria></ipcommoncriteriacommoncriteria>'
            } );
    } )
    .directive('ipcommoncriteriacommoncriteria', ipCommonCriteriaCommonCriteriaComponent)

export default IpCommonCriteriaCommonCriteria;