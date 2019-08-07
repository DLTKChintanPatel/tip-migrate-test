// LINT_TAG F2ECD10ADD87A834E7CE534608F07989820E9C09FB40F758A7CEEBEE812A9A51
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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