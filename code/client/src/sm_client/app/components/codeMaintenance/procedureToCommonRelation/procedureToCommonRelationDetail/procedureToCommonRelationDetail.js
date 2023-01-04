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
import procedureToCommonRelationDetailComponent from './procedureToCommonRelationDetail.component';
import procedureToCommonRelationDetailService from './procedureToCommonRelationDetail.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let ProcedureToCommonRelationDetail = angular.module( 'proceduretocommonrelationdetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation.proceduretocommonrelationdetail', {
                "url":      '/proceduretocommonrelationdetail',
                "template": '<proceduretocommonrelationdetail></proceduretocommonrelationdetail>'
            } );
    } )
    .directive( 'proceduretocommonrelationdetail', procedureToCommonRelationDetailComponent )
    .factory( 'procedureToCommonRelationDetailService', procedureToCommonRelationDetailService.factory );

export default ProcedureToCommonRelationDetail;