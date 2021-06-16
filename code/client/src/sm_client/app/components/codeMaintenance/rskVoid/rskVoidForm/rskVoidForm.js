// LINT_TAG 233FAB5285B41A50734F12B52D1C1DFB7B9417D22C263078CB22CF173A84A1FE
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