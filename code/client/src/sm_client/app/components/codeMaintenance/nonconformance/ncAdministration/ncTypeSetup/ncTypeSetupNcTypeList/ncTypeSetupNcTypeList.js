'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupNcTypeListComponent from './ncTypeSetupNcTypeList.component';
import ncTypeSetupNcTypeListService from './ncTypeSetupNcTypeList.svc';

let nctypesetupnctypelist = angular.module( 'nctypesetupnctypelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupnctypelist', {
                //"abstract": true,
                "url":      '/nctypelist',
                "template": '<nctypesetupnctypelist></nctypesetupnctypelist>',
                "params": {
                    accessType : null,  
                },
            } );
    } )
    .directive( 'nctypesetupnctypelist', ncTypeSetupNcTypeListComponent )
    .factory( 'ncTypeSetupNcTypeListService', ncTypeSetupNcTypeListService.factory );
export default nctypesetupnctypelist;