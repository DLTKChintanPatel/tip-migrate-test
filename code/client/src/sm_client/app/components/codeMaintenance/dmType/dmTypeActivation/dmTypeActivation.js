// LINT_TAG FE2DAE74555C38263E5795C60854501502E4309AE20E658A513D5F95F6E3E7DD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeActivationComponent from './dmTypeActivation.component';
import dmTypeActivationService from './dmTypeActivation.svc';

let dmtypeactivation = angular.module( 'dmtypeactivation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypeactivation', {
                //"abstract": true,
                "url":      '/dmtypeactivation',
                "template": '<dmtypeactivation></dmtypeactivation>',
                "params": {
                    "focus": null
                }
            } );
    } )
    .directive( 'dmtypeactivation', dmTypeActivationComponent )
    .factory( 'dmTypeActivationService', dmTypeActivationService.factory );
export default dmtypeactivation;