// LINT_TAG 35248B42142CDC900DAF2E141C852E6F75E85C8FCA9ECAA3C690BBE142886C10
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcManageIndentureLogEvents from '../tcManageIndentureLogEvents/tcManageIndentureLogEvents';
import tcManageIndentureEventHistoryComponent from './tcManageIndentureEventHistory.component';
import tcManageIndentureEventHistoryService from './tcManageIndentureEventHistory.svc';
import tcManageIndentureViewEvent from '../tcManageIndentureViewEvent/tcManageIndentureViewEvent';

let tcManageIndentureEventHistory = angular.module( 'tcManageIndentureEventHistory', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', tcManageIndentureLogEvents.name, tcManageIndentureViewEvent.name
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
