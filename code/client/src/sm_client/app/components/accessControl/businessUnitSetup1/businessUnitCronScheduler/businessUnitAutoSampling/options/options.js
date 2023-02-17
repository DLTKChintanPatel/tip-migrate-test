// LINT_TAG 9DAEFAF706BAA4E64805C49EC760BE664D763862881AACC5E7E71625FD4957C1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import optionsComponent from './options.component';
let options = angular.module( 'businessunitautosamplingoptions', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.options', {
                //"abstract": true,
                "url":      '/options',
                "template": '<autosamplingoptions></autosamplingoptions>'
            } );
    } )
    .directive( 'autosamplingoptions', optionsComponent );
export default options;
