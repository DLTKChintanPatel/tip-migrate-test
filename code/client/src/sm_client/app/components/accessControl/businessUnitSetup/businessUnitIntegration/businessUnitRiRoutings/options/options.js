// LINT_TAG A85622446187C557361977668FB3B4310C782AFB04585F3EE457D774DF04E4A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import optionsComponent from './options.component';
let options = angular.module( 'businessunitriroutingsoptions', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitriroutings.options', {
                //"abstract": true,
                "url":      '/options',
                "template": '<riroutingsoptions></riroutingsoptions>'
            } );
    } )
    .directive( 'riroutingsoptions', optionsComponent );
export default options;
