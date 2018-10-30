// LINT_TAG 67AA6650A0DE33DE56158682B4DDD92B3AA4F7E6CEEB1EB7BF5C5257A09C0595
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import menuItemAccessComponent from './menuItemAccess.component';
import menuItemAccessDomain from './menuItemAccess.domain';
import menuItemAccessService from './menuItemAccess.svc';
import securityGroupList from './securityGroupList/securityGroupList';
import menuItemAccessDetails from './menuItemAccessDetails/menuItemAccessDetails';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import messageDialogBox from '../../messageDialogBox/messageDialogBox'
// import Grid from '../../grid/grid';

let menuItemAccess = angular.module('app.accessControl.menuItemAccess', [
        'ui.router',
        'ui.bootstrap',
        securityGroupList.name,
        menuItemAccessDetails.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.menuitemaccess', {
                url: '/menuitemaccess',
                abstract: false,
                template: '<menuitemaccess></menuitemaccess>'
            });
    })
    .directive('menuitemaccess', menuItemAccessComponent)
    .factory('menuItemAccessService', menuItemAccessService.factory)
    .factory('menuItemAccessDomain', menuItemAccessDomain.factory);

export default menuItemAccess;