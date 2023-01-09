// LINT_TAG 52006B96E2912F672038CA03AF9EF2728678268C100B94DF7C5176B93B741BE3
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import ServerLogMaintenanceService from './ServerLogMaintenance.svc';
import ServerLogMaintenanceDomain from './ServerLogMaintenance.domain';
import ServerLogMaintenanceComponent from './ServerLogMaintenance.component';
import messageDialogBox from '../../../../messageDialogBox/MessageDialogBox';

let ServerLogMaintenance = angular.module('app.serverlogmaintenance', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.accesscontrol.serverlogmaintenance', {
            "url":      '/serverlogmaintenance',
            "template": '<serverlogmaintenance></serverlogmaintenance>'
        });
    })
    .directive('serverlogmaintenance', ServerLogMaintenanceComponent)
    .factory('serverLogMaintenanceDomain', ServerLogMaintenanceDomain.factory)
    .factory('serverLogMaintenanceService', ServerLogMaintenanceService.factory);

export default ServerLogMaintenance;
