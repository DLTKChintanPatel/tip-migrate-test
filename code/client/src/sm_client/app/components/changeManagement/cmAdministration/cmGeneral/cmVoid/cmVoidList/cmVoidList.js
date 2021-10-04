// LINT_TAG 283F3A065D268A00C6472DB2365791B65F457ABE5DEAE9C956ECE0E812B6E7E0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import CmVoidListComponent from './cmVoidList.component';
import CmVoidListService from './cmVoidList.svc';

let cmvoidlist = angular.module( 'cmvoidlist', [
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
export default cmvoidlist;