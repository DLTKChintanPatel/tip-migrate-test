// LINT_TAG E4DA80FBD7D5374D1E52E7BA810A41DAB1A6566648640C625ED32474D2DC20E8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import apqVoidFormComponent from './apqVoidForm.component';
import apqVoidFormService from './apqVoidForm.svc';

let apqvoidform = angular.module( 'apqvoidform', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqvoid.apqvoidform', {
                "url":      '/apqvoidform',
                "template": '<apqvoidform></apqvoidform>'
            } );
    } )
    .directive( 'apqvoidform', apqVoidFormComponent )
    .factory( 'apqVoidFormService', apqVoidFormService.factory );
export default apqvoidform;