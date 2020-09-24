// LINT_TAG 2CBC6DF00E45B50E1C3C77827241737340EB6E1275D79D1A97238E4A4E724D6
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