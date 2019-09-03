// LINT_TAG D8854AF5DAD06614C78103DA385F4FB0220530CE5D4CE94BD105A1FB8B7F5230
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