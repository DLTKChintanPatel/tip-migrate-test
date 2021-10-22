// LINT_TAG A6840AB04C4FC4ED7D9D4BFC674DFA2F5512020FDCE8BF27766D1DA77B3D7D9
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