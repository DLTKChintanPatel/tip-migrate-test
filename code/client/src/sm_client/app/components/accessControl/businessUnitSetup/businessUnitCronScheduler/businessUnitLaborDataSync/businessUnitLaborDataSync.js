// LINT_TAG E19CFC3FD130C9252FD2C97DE78FFBE448FA0DD47E28C1B4F54F98A5207B7699
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import businessUnitLaborDataSyncComponent from './businessUnitLaborDataSync.component.js';
import businessUnitLaborDataSyncDomain from './businessUnitLaborDataSync.domain';
import businessUnitLaborDataSyncService from './businessUnitLaborDataSync.svc';
import 'angular-ui-sortable';
import agentLog from './agentLog/agentLog';
import options from './options/options';
import schedule from './schedule/schedule';
import maintainence from './maintainence/maintainence.js';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let businessUnitLaborDataSync = angular.module( 'app.businessUnitLaborDataSync', [
    'ui.router',
    'ui.bootstrap',
    agentLog.name,
    options.name,
    schedule.name,
    maintainence.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/agentlog');
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync', {
                "url":      '/businessunitlabordatasync',
                "template": '<businessunitlabordatasync></businessunitlabordatasync>'
            } );
    } )
    .directive( 'businessunitlabordatasync', businessUnitLaborDataSyncComponent )
    .factory( 'businessUnitLaborDataSyncDomain', businessUnitLaborDataSyncDomain.factory )
    .factory( 'businessUnitLaborDataSyncService', businessUnitLaborDataSyncService.factory );
export default businessUnitLaborDataSync;
