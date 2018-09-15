// LINT_TAG 85421DFD413D4CB456F9B68A855229D3464FEB1D097FF224C117D2BD49A89652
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
