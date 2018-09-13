// LINT_TAG 24085B773EAB90DE672BC1B7A1D016AA8F47B7F1DDA69B05FA0517B11D92B1B2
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
// import Grid from '../../grid/grid';

let menuItemAccess = angular.module('app.accessControl.menuItemAccess', [
        'ui.router',
        'ui.bootstrap',
        securityGroupList.name,
        menuItemAccessDetails.name,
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