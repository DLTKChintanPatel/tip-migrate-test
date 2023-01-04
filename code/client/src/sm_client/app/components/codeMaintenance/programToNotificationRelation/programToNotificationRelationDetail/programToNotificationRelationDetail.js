// LINT_TAG B93A651D65CC994C38C009E03061C83EDD6B0B7D783780F79CCF097BE2CA077C
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import programToNotificationRelationDetailComponent from './programToNotificationRelationDetail.component';
import programToNotificationRelationDetailService from './programToNotificationRelationDetail.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let ProgramToNotificationRelationDetail = angular.module( 'programtonotificationrelationdetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation.programtonotificationrelationdetail', {
                "url":      '/programtonotificationrelationdetail',
                "template": '<programtonotificationrelationdetail></programtonotificationrelationdetail>'
            } );
    } )
    .directive( 'programtonotificationrelationdetail', programToNotificationRelationDetailComponent )
    .factory( 'programToNotificationRelationDetailService', programToNotificationRelationDetailService.factory );

export default ProgramToNotificationRelationDetail;