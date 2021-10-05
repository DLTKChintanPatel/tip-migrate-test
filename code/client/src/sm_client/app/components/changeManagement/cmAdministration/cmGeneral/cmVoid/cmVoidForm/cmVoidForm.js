// LINT_TAG D41D55EAE32CBFAF418B69A6D32E31BEDC77A1938A90CD3CC6A31E153A649FA4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import CmVoidFormComponent from './cmVoidForm.component';
import CmVoidFormService from './cmVoidForm.svc';

let cmVoidForm = angular.module( 'cmvoidform', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmvoid.cmvoidform', {
                "url":      '/cmvoidform',
                "template": '<cmvoidform></cmvoidform>'
            } );
    } )
    .directive( 'cmvoidform', CmVoidFormComponent )
    .factory( 'cmVoidFormService', CmVoidFormService.factory );
export default cmVoidForm;
