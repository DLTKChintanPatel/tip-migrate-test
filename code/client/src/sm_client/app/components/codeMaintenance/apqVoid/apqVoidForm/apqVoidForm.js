// LINT_TAG 23AA45D47199590BCBD73D7CCF32C41EB7B86A73035D3511CA31F8F6900CA804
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