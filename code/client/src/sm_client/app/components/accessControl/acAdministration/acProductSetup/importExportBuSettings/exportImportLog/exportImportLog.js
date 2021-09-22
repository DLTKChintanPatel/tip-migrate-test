// LINT_TAG B65F938807ECB1F4CFD3B024573785D07F5D910E5821FCC8163391D7B56EF843
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import exportImportLogComponent from './exportImportLog.component';
import exportImportLogService from './exportImportLog.svc';
let exportImportLog = angular.module( 'exportImportLog', [
    'ui.router',
    'ui.bootstrap'
] )
    .directive( 'exportImportLog', exportImportLogComponent )
    .factory( 'exportImportLogService', exportImportLogService.factory );
export default exportImportLog;
