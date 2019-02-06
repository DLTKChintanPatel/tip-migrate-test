// LINT_TAG A91839E6BF116291039B8A5684747DE17ABC31FFAB6DEC8466006B355F04334B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import caVoidFormComponent from './caVoidForm.component';
import caVoidFormService from './caVoidForm.svc';

let cavoidform = angular.module( 'cavoidform', [
    'ui.router', 'ui.bootstrap', 'ngSanitize','app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cavoid.cavoidform', {
                //"abstract": true,
                "url":      '/cavoidform',
                "template": '<cavoidform></cavoidform>'
            } );
    } )
    .directive( 'cavoidform', caVoidFormComponent )
    .factory( 'caVoidFormService', caVoidFormService.factory );
export default cavoidform;