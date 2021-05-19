// LINT_TAG F187D8EE26E48DD0AEEA38DCF834236382052F558E55087B552D9354962182BC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import fmeVoidFormComponent from './fmeVoidForm.component';
import fmeVoidFormService from './fmeVoidForm.svc';

let fmevoidform = angular.module( 'fmevoidform', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmevoid.fmevoidform', {
                "url":      '/fmevoidform',
                "template": '<fmevoidform></fmevoidform>'
            } );
    } )
    .directive( 'fmevoidform', fmeVoidFormComponent )
    .factory( 'fmeVoidFormService', fmeVoidFormService.factory );
export default fmevoidform;