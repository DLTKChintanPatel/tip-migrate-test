// LINT_TAG 3822615B7B2F2B32123F74E10E5429368A10BBBD7D552B71D9B309CA6F0B5B00
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import messageDialogBox from '../messageDialogBox/messageDialogBox';

import motdComponent from './motd.component';
import motdDomain from './motd.domain';
import motdService from './motd.svc';

import motdQuery from './motdQuery/motdQuery';
import motdList from './motdList/motdList';
import motdDetail from './motdDetail/motdDetail';

let motdModule = angular.module( 'app.motd', [
    'dx', 'ngSanitize', 'app.common',
    'ui.router',
    'ui.bootstrap', 'dx',
    messageDialogBox.name,
    motdQuery.name,
    motdList.name,
    motdDetail.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.motd', {
                "abstract": true,
                "url":      '/motd',
                "template": '<motd></motd>'
            } );
    } )
    .directive( 'motd', motdComponent )
    .factory( 'motdService', motdService.factory )
    .factory( 'motdDomain', motdDomain.factory );

export default motdModule;
