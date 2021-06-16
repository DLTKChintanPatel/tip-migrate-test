// LINT_TAG 75E358F8B46D3BA9F3CBD4CEEBD857A58AAF24CC20D90446203DE1317E2725EE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import RSKVoidComponent from './rskVoid.component.js';
import RSKVoidDomain from './rskVoid.domain';
import RSKVoidService from './rskVoid.svc.js';
import rskVoidQuery from './rskVoidQuery/rskVoidQuery';
import rskVoidList from './rskVoidList/rskVoidList';
import rskVoidForm from './rskVoidForm/rskVoidForm';

let rskVoid = angular.module( 'app.rskvoid', [
    'ui.router',
    'ui.bootstrap',
    rskVoidQuery.name,
    rskVoidList.name,
    rskVoidForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskvoid', {
                "abstract": true,
                "url":      '/rskvoid',
                "template": '<rskvoid></rskvoid>'
            } );
    } )
    .directive( 'rskvoid', RSKVoidComponent )
    .factory( 'rskvoiddomain', RSKVoidDomain.factory )
    .factory( 'rskvoidservice', RSKVoidService.factory );
export default rskVoid;