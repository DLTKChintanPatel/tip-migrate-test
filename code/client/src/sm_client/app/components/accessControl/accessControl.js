// LINT_TAG 89448DCFA9B1F888E83D53C7CDD615E6703778EA081F66D8B636583624A8143D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import accessControlComponent from './accessControl.component';
import accessControlDomain from './accessControl.domain';
import loginId from './loginId/loginId';
import menuItemAccess from './menuItemAccess/menuItemAccess';
import businessUnitSetup from './businessUnitSetup/businessUnitSetup';
import acSecurityGroup from './acAdministration/acGeneral/acSecurityGroup/acSecurityGroup';
// import transactionLog from './acAdministration/acGeneral/transactionLog/transactionLog';
import cloneData from './acAdministration/acGeneral/cloneData/cloneData';
import globalProductParameters from './acAdministration/acProductSetup/globalProductParameters/globalProductParameters';
import loggedInUsers from './acAdministration/acGeneral/loggedInUsers/loggedInUsers';
import importExportBuSettings from './acAdministration/acProductSetup/importExportBuSettings/importExportBuSettings';
import serverLogMaintenance from './acAdministration/acGeneral/serverLogMaintenance/serverLogMaintnenance';
import 'angular-ui-sortable';

let accessControl = angular.module('app.accessControl', [
    'ui.router',
    'ui.bootstrap',
    loginId.name,
    menuItemAccess.name,
    businessUnitSetup.name,
    acSecurityGroup.name,
    globalProductParameters.name,
    // transactionLog.name,
    cloneData.name,
    loggedInUsers.name,
    importExportBuSettings.name,
    serverLogMaintenance.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol', {
                "abstract": true,
                "url":      '/accesscontrol',
                "template": '<accesscontrol></accesscontrol>'
            });
    })
    .directive('accesscontrol', accessControlComponent)
    .factory('accesscontrolDomain', accessControlDomain.factory);
export default accessControl;
