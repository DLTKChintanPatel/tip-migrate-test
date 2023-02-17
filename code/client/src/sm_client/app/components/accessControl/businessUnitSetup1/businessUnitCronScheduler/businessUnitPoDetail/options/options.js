// LINT_TAG 5D5932001AFA98EE7AD205D1162707467EF1D982D403A52608582D028EBD6CF8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import optionsComponent from './options.component';
let options = angular.module( 'businessunitpodetailoptions', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.options', {
                //"abstract": true,
                "url":      '/options',
                "template": '<podetailoptions></podetailoptions>'
            } );
    } )
    .directive( 'podetailoptions', optionsComponent );
export default options;