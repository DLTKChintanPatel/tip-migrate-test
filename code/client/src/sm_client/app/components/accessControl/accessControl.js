// LINT_TAG B86D70E1BF7F3C87753619BE8ACD53F20EFF3D315897384B60C5B71BB7DE79DD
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
import 'angular-ui-sortable';

let accessControl = angular.module('app.accessControl', [
        'ui.router',
        'ui.bootstrap',
        loginId.name,
        menuItemAccess.name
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
