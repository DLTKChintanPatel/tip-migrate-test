// LINT_TAG D34D8866B6A38D84D1E5BDB18883E035DD276A9740478CD07F2F1746FDDA7920
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import CmVoidComponent from './cmVoid.component.js';
import CmVoidDomain from './cmVoid.domain';
import CmVoidService from './cmVoid.svc.js';
import CmVoidQuery from './cmVoidQuery/cmVoidQuery';
import CmVoidList from './cmVoidList/cmVoidList';
import CmVoidForm from './cmVoidForm/cmVoidForm';

let cmVoid = angular.module( 'app.cmvoid', [
    'ui.router',
    'ui.bootstrap',
    CmVoidQuery.name,
    CmVoidList.name,
    CmVoidForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmvoid', {
                "abstract": true,
                "url":      '/cmvoid',
                "template": '<cmvoid></cmvoid>'
            } );
    } )
    .directive( 'cmvoid', CmVoidComponent )
    .factory( 'cmVoidDomain', CmVoidDomain.factory )
    .factory( 'cmVoidService', CmVoidService.factory );
export default cmVoid;