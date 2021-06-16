// LINT_TAG E4DA80FBD7D5374D1E52E7BA810A41DAB1A6566648640C625ED32474D2DC20E8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import rskVoidFormComponent from './rskVoidForm.component';
import rskVoidFormService from './rskVoidForm.svc';

let rskvoidform = angular.module( 'rskvoidform', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskvoid.rskvoidform', {
                "url":      '/rskvoidform',
                "template": '<rskvoidform></rskvoidform>'
            } );
    } )
    .directive( 'rskvoidform', rskVoidFormComponent )
    .factory( 'rskVoidFormService', rskVoidFormService.factory );
export default rskvoidform;