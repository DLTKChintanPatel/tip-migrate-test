// LINT_TAG 63D00320EE710ACAAA62A3E2DFCF8200C58695B4FDB3CC4B812A46B92A43CE34
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import optionsComponent from './options.component';
import optionsService from './options.svc';
let options = angular.module( 'options', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.configurationinterface.options', {
                //"abstract": true,
                "url":      '/options',
                "template": '<options></options>'
            } );
    } )
    .directive( 'options', optionsComponent )
    .factory( 'optionsService', optionsService.factory );
export default options;