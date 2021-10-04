// LINT_TAG 5A0BADA70F92798FA18862AB6EF190E0922E0D96D16BB277D2D5E074903B30D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import CmVoidFormComponent from './cmVoidForm.component';
import CmVoidFormService from './cmVoidForm.svc';

let cmvoidform = angular.module( 'cmvoidform', [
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
export default cmvoidform;