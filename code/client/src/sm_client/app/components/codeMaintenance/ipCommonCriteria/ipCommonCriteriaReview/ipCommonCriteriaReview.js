'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipCommonCriteriaReviewComponent from './ipCommonCriteriaReview.component';
import ipCommonCriteriaReviewService from  './ipCommonCriteriaReview.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let IpCommonCriteriaReview = angular.module( 'ipcommoncriteriareview', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipcommoncriteria.ipcommoncriteriareview', {
                "url":      '/ipcommoncriteriareview',
                "template": '<ipcommoncriteriareview></ipcommoncriteriareview>'
            } );
    } )
    .directive('ipcommoncriteriareview', ipCommonCriteriaReviewComponent)
    .factory('ipCommonCriteriaReviewService', ipCommonCriteriaReviewService.factory);

export default IpCommonCriteriaReview;