// LINT_TAG 847B5ADD27CD82B3367A42B9175B0DB9CB907BDA3A9AFCBD6146E502059D3C44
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
import * as dx from 'devextreme/dist/js/dx.all';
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