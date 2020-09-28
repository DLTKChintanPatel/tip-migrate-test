// LINT_TAG 75E358F8B46D3BA9F3CBD4CEEBD857A58AAF24CC20D90446203DE1317E2725EE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import APQVoidComponent from './apqVoid.component.js';
import APQVoidDomain from './apqVoid.domain';
import APQVoidService from './apqVoid.svc.js';
import apqVoidQuery from './apqVoidQuery/apqVoidQuery';
import apqVoidList from './apqVoidList/apqVoidList';
import apqVoidForm from './apqVoidForm/apqVoidForm';

let apqVoid = angular.module( 'app.apqvoid', [
    'ui.router',
    'ui.bootstrap',
    apqVoidQuery.name,
    apqVoidList.name,
    apqVoidForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqvoid', {
                "abstract": true,
                "url":      '/apqvoid',
                "template": '<apqvoid></apqvoid>'
            } );
    } )
    .directive( 'apqvoid', APQVoidComponent )
    .factory( 'apqvoiddomain', APQVoidDomain.factory )
    .factory( 'apqvoidservice', APQVoidService.factory );
export default apqVoid;