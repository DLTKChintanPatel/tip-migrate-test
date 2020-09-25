// LINT_TAG DFB55F658758DB55189A6D7E87C80BF737374A4BA0AD76FD8977BD35FA50EEF7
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