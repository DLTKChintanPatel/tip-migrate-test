'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeListComponent from './dmTypeList.component';
import dmTypeListService from './dmTypeList.svc';

let dmtypelist = angular.module( 'dmtypelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypelist', {
                //"abstract": true,
                "url":      '/dmtypelist',
                "template": '<dmtypelist></dmtypelist>',
                "params": {
                    accessType : null,  
                },
            } );
    } )
    .directive( 'dmtypelist', dmTypeListComponent )
    .factory( 'dmTypeListService', dmTypeListService.factory );
export default dmtypelist;