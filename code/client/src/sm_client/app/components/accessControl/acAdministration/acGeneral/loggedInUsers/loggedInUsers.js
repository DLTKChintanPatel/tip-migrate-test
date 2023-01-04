// LINT_TAG E1763550EAFCCA84FE0B92A28E0C98F8FEEF5A71B3E7B267D44C09C0D6906528
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

import loggedInUsersComponent from './loggedInUsers.component';
import loggedInUsersDomain from './loggedInUsers.domain';
import loggedInUsersService from './loggedInUsers.svc';

import loggedInUsersList from './loggedInUsersList/loggedInUsersList';
import loggedInUsersChart from './loggedInUsersChart/loggedInUsersChart';

let loggedInUsersModule = angular.module( 'loggedInUsers', [
    'dx', 'ngSanitize', 'app.common',
    'ui.router',
    'ui.bootstrap', 'dx',
    messageDialogBox.name,
    loggedInUsersList.name,
    loggedInUsersChart.name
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
