// LINT_TAG E5A71497AB4C7A3824E1C077F6594B86E8C2703EA3C081D3EC0B6ABF45CF5A3B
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
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitpodetail.options', {
                //"abstract": true,
                "url":      '/options',
                "template": '<podetailoptions></podetailoptions>'
            } );
    } )
    .directive( 'podetailoptions', optionsComponent );
export default options;