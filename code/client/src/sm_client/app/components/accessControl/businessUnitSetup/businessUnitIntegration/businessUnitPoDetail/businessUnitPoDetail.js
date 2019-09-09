// LINT_TAG F5E124B5F50130EBF85AADD9C38FA621A803BC45C1B875271E1038EFACED7CC3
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
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitpodetail', {
                "abstract": true,
                "url":      '/businessunitpodetail',
                "template": '<businessunitpodetail></businessunitpodetail>'
            } );
    } )
    .directive( 'businessunitpodetail', businessUnitPoDetailComponent )
    .factory( 'businessUnitPoDetailDomain', businessUnitPoDetailDomain.factory )
    .factory( 'businessUnitPoDetailService', businessUnitPoDetailService.factory );
export default businessUnitPoDetail;