// LINT_TAG 1196AF6BF82B72FBC7F414E6CA185110C913B3C0BE65472144ADED9FD2BD4083
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import logComponent from './log.component';
import logQueryService from './log.svc';
let logquery = angular.module( 'log', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.configurationinterface.log', {
                //"abstract": true,
                "url":      '/log',
                "template": '<log></log>'
            } );
    } )
    .directive( 'log', logComponent )
    .factory( 'logQueryService', logQueryService.factory );
export default logquery;