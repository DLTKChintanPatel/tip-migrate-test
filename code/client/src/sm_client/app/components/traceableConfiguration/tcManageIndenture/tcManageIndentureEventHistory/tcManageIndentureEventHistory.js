// LINT_TAG 40DDD1ED8484DEC7B824B6D982E6EFA77EBAE4CBD16C8960B1D6F5ABCB43211E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcManageIndentureLogEvents from '../tcManageIndentureLogEvents/tcManageIndentureLogEvents';
import tcManageIndentureEventHistoryComponent from './tcManageIndentureEventHistory.component';
import tcManageIndentureEventHistoryService from './tcManageIndentureEventHistory.svc';

let tcManageIndentureEventHistory = angular.module( 'tcManageIndentureEventHistory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', tcManageIndentureLogEvents.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindentureeventhistory', {
                "url":      '/tcmanageindentureeventhistory',
                "template": '<tcmanageindentureeventhistory></tcmanageindentureeventhistory>'
            } );
    } )
    .directive( 'tcmanageindentureeventhistory', tcManageIndentureEventHistoryComponent )
    .factory( 'tcManageIndentureEventHistoryService', tcManageIndentureEventHistoryService.factory );

export default tcManageIndentureEventHistory;