'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ipCommonCriteriaComponent from './ipCommonCriteria.component';
import ipCommonCriteriaService from './ipCommonCriteria.svc';
import ipCommonCriteriaDomain from './ipCommonCriteria.domain';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';

let IpCommonCriteria = angular.module( 'ipcommoncriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipinspect.ipcommoncriteria', {
                "url":      '/ipcommoncriteria',
                "template": '<ipcommoncriteria></ipcommoncriteria>'
            } );
    } )
    .directive( 'ipcommoncriteria', ipCommonCriteriaComponent )
    .factory( 'ipcommoncriteriadomain', ipCommonCriteriaDomain.factory )
    .factory( 'ipCommonCriteriaService', ipCommonCriteriaService.factory );

export default IpCommonCriteria;