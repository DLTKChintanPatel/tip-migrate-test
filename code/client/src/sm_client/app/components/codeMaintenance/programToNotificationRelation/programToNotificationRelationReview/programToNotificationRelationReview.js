'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import programToNotificationRelationReviewComponent from './programToNotificationRelationReview.component';
import programToNotificationRelationReviewService from  './programToNotificationRelationReview.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let ProgramToNotificationRelationReview = angular.module( 'programtonotificationrelationreview', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation.programtonotificationrelationreview', {
                "url":      '/programtonotificationrelationreview',
                "template": '<programtonotificationrelationreview></programtonotificationrelationreview>'
            } );
    } )
    .directive('programtonotificationrelationreview', programToNotificationRelationReviewComponent)
    .factory('programToNotificationRelationReviewService', programToNotificationRelationReviewService.factory);

export default ProgramToNotificationRelationReview;