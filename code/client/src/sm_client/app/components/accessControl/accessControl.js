// LINT_TAG 645B687CD31C6383F8F8742131E71DBEE6C35D0121F5F54A4EF8F693AC895997
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import accessControlComponent from './accessControl.component';
import accessControlDomain from './accessControl.domain';
import loginId from './loginId/loginId';
import menuItemAccess from './menuItemAccess/menuItemAccess';
import businessUnitSetup from './businessUnitSetup/businessUnitSetup';
import acSecurityGroup from './acAdministration/acGeneral/acSecurityGroup/acSecurityGroup'
import 'angular-ui-sortable';

let accessControl = angular.module('app.accessControl', [
        'ui.router',
        'ui.bootstrap',
        loginId.name,
        menuItemAccess.name,
        businessUnitSetup.name,
        acSecurityGroup.name,
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol', {
                abstract: true,
                url: '/accesscontrol',
                template: '<accesscontrol></accesscontrol>'
            });
    })
    .directive('accesscontrol', accessControlComponent)
    .factory('accesscontrolDomain', accessControlDomain.factory);
export default accessControl;
