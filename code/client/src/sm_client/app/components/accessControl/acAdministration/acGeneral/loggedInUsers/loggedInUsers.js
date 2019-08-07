// LINT_TAG FC7D17BD73BA6271AF8F94376BC98421306A31461F460A9712F064583740F51C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

import loggedInUsersComponent from './loggedInUsers.component';
import loggedInUsersDomain from './loggedInUsers.domain';
import loggedInUsersService from './loggedInUsers.svc';

import loggedInUsersList from './loggedInUsersList/loggedInUsersList';

let loggedInUsersModule = angular.module( 'loggedInUsers', [
    'dx', 'ngSanitize', 'app.common',
    'ui.router',
    'ui.bootstrap', 'dx',
    messageDialogBox.name,
    loggedInUsersList.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.accesscontrol.loggedinusers', {
                "abstract": true,
                "url":      '/loggedinusers',
                "template": '<loggedinusers></loggedinusers>'
            } );
    } )
    .directive( 'loggedinusers', loggedInUsersComponent )
    .factory( 'loggedInUsersService', loggedInUsersService.factory )
    .factory( 'loggedInUsersDomain', loggedInUsersDomain.factory );

export default loggedInUsersModule;
