// LINT_TAG 656BAFBDB839BB2603C8673818A16E9B7A4A9AA15ED033A0B3268B4F77EB4610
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
