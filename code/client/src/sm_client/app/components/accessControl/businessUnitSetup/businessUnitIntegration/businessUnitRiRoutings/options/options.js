// LINT_TAG D2DB95DF0A5BAF469E226A730A3AFB005DFC03DB4D33A74BDAAEF1FB53B19E5E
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
