// LINT_TAG 5CE62ED6BDDA524F29AD9B51513D694611EFDDD911A4C5F3FD0A9C9392898A8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import rskEscalationQueryComponent from './rskEscalationQuery.component';
import rskEscalationQueryService from './rskEscalationQuery.svc';

let rskescalationquery = angular.module( 'rskescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskescalation.rskescalationquery', {
                "url":      '/rskescalationquery',
                "template": '<rskescalationquery></rskescalationquery>'
            } );
    } )
    .directive( 'rskescalationquery', rskEscalationQueryComponent )
    .factory( 'rskEscalationQueryService', rskEscalationQueryService.factory );

export default rskescalationquery;