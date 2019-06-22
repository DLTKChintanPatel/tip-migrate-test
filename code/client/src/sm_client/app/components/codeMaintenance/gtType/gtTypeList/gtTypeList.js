'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTypeListComponent from './gtTypeList.component';
import gtTypeListService from './gtTypeList.svc';

let gttypelist = angular.module( 'gttypelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.gttype.gttypelist', {
                //"abstract": true,
                "url":      '/gttypelist',
                "template": '<gttypelist></gttypelist>',
                "params": {
                    accessType : null,  
                },
            } );
    } )
    .directive( 'gttypelist', gtTypeListComponent )
    .factory( 'gtTypeListService', gtTypeListService.factory );
export default gttypelist;