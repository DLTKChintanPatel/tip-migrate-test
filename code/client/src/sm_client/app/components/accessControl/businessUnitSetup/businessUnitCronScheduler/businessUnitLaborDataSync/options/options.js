// LINT_TAG DC38529273CCF11E671EE6C417885807216288D4892BE9C9619F41112F92098A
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