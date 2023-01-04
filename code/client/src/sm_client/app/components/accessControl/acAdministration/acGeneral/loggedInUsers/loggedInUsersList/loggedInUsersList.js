// LINT_TAG D51C1EFD9562A388A57C76F3046F892AEEB960734F4AA634006F242BF8D7E2A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../grid/grid';
import messageDialogBox from '../../../../../messageDialogBox/messageDialogBox';
import loggedInUsersListComponent from './loggedInUsersList.component';
import loggedInUsersListService from './loggedInUsersList.svc';

let loggedInUsersList = angular.module('loggedInUsersList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loggedinusers.loggedinuserslist', {
                "url":      '/loggedinuserslist',
                "template": '<loggedinuserslist></loggedinuserslist>',
            });
    })
    .directive('loggedinuserslist', loggedInUsersListComponent)
    .factory('loggedInUsersListService', loggedInUsersListService.factory);

export default loggedInUsersList;