'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import procedureToCommonRelationReviewComponent from './procedureToCommonRelationReview.component';
import procedureToCommonRelationReviewService from  './procedureToCommonRelationReview.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let ProcedureToCommonRelationReview = angular.module( 'proceduretocommonrelationreview', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation.proceduretocommonrelationreview', {
                "url":      '/proceduretocommonrelationreview',
                "template": '<proceduretocommonrelationreview></proceduretocommonrelationreview>'
            } );
    } )
    .directive('proceduretocommonrelationreview', procedureToCommonRelationReviewComponent)
    .factory('procedureToCommonRelationReviewService', procedureToCommonRelationReviewService.factory);

export default ProcedureToCommonRelationReview;