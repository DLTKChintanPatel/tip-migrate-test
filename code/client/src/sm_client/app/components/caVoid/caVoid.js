// LINT_TAG 58D4DA99CB7AEF9D95DF36A836A05E38B5BC376C51CC984F63B43183B79635B1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import CaVoidComponent from './caVoid.component.js';
import CaVoidDomain from './caVoid.domain';
import CaVoidService from './caVoid.svc.js';
import 'angular-ui-sortable';
import caVoidQuery from './caVoidQuery/caVoidQuery';
import caVoidList from './caVoidList/caVoidList';
import caVoidForm from './caVoidForm/caVoidForm';

let caVoid = angular.module( 'app.cavoid', [
    'ui.router',
    'ui.bootstrap',
    caVoidQuery.name,
    caVoidList.name,
    caVoidForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cavoid', {
                "abstract": true,
                "url":      '/cavoid',
                "template": '<cavoid></cavoid>'
            } );
    } )
    .directive( 'cavoid', CaVoidComponent )
    .factory( 'cavoiddomain', CaVoidDomain.factory )
    .factory( 'cavoidservice', CaVoidService.factory );
export default caVoid;