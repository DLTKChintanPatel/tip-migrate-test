// LINT_TAG A60769FE942AE27D7FB73E462FA456CF76DACE6C7229A66220E2FBAF0F19117F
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