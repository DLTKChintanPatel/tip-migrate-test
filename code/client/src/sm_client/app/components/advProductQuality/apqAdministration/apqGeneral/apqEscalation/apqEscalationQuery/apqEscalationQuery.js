// LINT_TAG 5CE62ED6BDDA524F29AD9B51513D694611EFDDD911A4C5F3FD0A9C9392898A8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import apqEscalationQueryComponent from './apqEscalationQuery.component';
import apqEscalationQueryService from './apqEscalationQuery.svc';

let apqescalationquery = angular.module( 'apqescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqescalation.apqescalationquery', {
                "url":      '/apqescalationquery',
                "template": '<apqescalationquery></apqescalationquery>'
            } );
    } )
    .directive( 'apqescalationquery', apqEscalationQueryComponent )
    .factory( 'apqEscalationQueryService', apqEscalationQueryService.factory );

export default apqescalationquery;