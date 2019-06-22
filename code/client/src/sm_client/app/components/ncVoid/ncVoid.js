// LINT_TAG 32FAD73331C3C34A42573181497ED66666081BF13CA8E0D5E0DDD526F67CBD4A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import NcVoidComponent from './ncVoid.component.js';
import NcVoidDomain from './ncVoid.domain';
import NcVoidService from './ncVoid.svc';
import 'angular-ui-sortable';
import ncVoidQuery from './ncVoidQuery/ncVoidQuery';
import ncVoidList from './ncVoidList/ncVoidList';
import ncVoidForm from './ncVoidForm/ncVoidForm';

let ncVoid = angular.module( 'app.ncvoid', [
    'ui.router',
    'ui.bootstrap',
    ncVoidQuery.name,
    ncVoidList.name,
    ncVoidForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncvoid', {
                "abstract": true,
                "url":      '/ncvoid',
                "template": '<ncvoid></ncvoid>'
            } );
    } )
    .directive( 'ncvoid', NcVoidComponent )
    .factory( 'ncvoiddomain', NcVoidDomain.factory )
    .factory( 'ncvoidservice', NcVoidService.factory );
export default ncVoid;