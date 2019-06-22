// LINT_TAG 4E75B9709527499077EC7B86DF657D339881DF66C16F83A55D35DF8C61178885
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caVoidListComponent from './caVoidList.component';
import caVoidListService from './caVoidList.svc';

let cavoidlist = angular.module( 'cavoidlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cavoid.cavoidlist', {
                //"abstract": true,
                "url":      '/cavoidlist',
                "template": '<cavoidlist></cavoidlist>'
            } );
    } )
    .directive( 'cavoidlist', caVoidListComponent )
    .factory( 'caVoidListService', caVoidListService.factory );
export default cavoidlist;