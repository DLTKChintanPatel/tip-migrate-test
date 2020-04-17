// LINT_TAG B65ECBBD68CBB405A618B3BBE6E6D721BCBF09302EA7AC33A23234C7BBD9045C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import businessUnitPoDetailComponent from './businessUnitPoDetail.component.js';
import businessUnitPoDetailDomain from './businessUnitPoDetail.domain';
import businessUnitPoDetailService from './businessUnitPoDetail.svc';
import 'angular-ui-sortable';
import agentLog from './agentLog/agentLog';
import options from './options/options';
import schedule from './schedule/schedule';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let businessUnitPoDetail = angular.module( 'app.businessUnitPoDetail', [
    'ui.router',
    'ui.bootstrap',
    agentLog.name,
    options.name,
    schedule.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitpodetail', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitpodetail/agentlog');
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail', {
                "url":      '/businessunitpodetail',
                "template": '<businessunitpodetail></businessunitpodetail>'
            } );
    } )
    .directive( 'businessunitpodetail', businessUnitPoDetailComponent )
    .factory( 'businessUnitPoDetailDomain', businessUnitPoDetailDomain.factory )
    .factory( 'businessUnitPoDetailService', businessUnitPoDetailService.factory );
export default businessUnitPoDetail;