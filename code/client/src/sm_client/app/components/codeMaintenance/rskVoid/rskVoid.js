// LINT_TAG 13C0F734AE71539F036F10E70248C4CD611E75F1A7025CE80E3E21102DC01717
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