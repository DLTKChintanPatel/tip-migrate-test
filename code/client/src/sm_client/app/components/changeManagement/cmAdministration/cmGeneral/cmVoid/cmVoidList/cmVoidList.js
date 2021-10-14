// LINT_TAG 5A0338FCA1870C9DED3708A3BF50931CD57A811DB7CAED8647F208DAD6662558
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import CmVoidListComponent from './cmVoidList.component';
import CmVoidListService from './cmVoidList.svc';

let cmVoidList = angular.module( 'cmvoidlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmvoid.cmvoidlist', {
                "url":      '/cmvoidlist',
                "template": '<cmvoidlist></cmvoidlist>'
            } );
    } )
    .directive( 'cmvoidlist', CmVoidListComponent )
    .factory( 'cmVoidListService', CmVoidListService.factory );
export default cmVoidList;
