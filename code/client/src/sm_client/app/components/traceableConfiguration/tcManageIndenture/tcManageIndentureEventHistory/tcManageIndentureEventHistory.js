// LINT_TAG D61EABB9BF71AF99C89B4C69EBC72A8A697A55E6653202CA6DED7A9715D5E996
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
