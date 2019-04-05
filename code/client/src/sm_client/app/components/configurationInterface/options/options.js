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