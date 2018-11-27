// LINT_TAG B4F294FD9DAB6A3AF20F9D6646B449C3A98AC5A7B120FBEA6CDDAFA36F9096B3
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