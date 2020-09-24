// LINT_TAG 6257B90CD94CACD62735A73978B76B41A6913955B02FA0146B7390F8A0F9DCAE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import APQVoidQueryComponent from './apqVoidQuery.component';
import APQVoidQueryService from './apqVoidQuery.svc';

let apqvoidquery = angular.module( 'apqvoidquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqvoid.apqvoidquery', {
                "url":      '/apqvoidquery',
                "template": '<apqvoidquery></apqvoidquery>'
            } );
    } )
    .directive( 'apqvoidquery', APQVoidQueryComponent )
    .factory( 'apqVoidQueryService', APQVoidQueryService.factory );
export default apqvoidquery;