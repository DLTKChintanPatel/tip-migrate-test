// LINT_TAG 5CE62ED6BDDA524F29AD9B51513D694611EFDDD911A4C5F3FD0A9C9392898A8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import cmEscalationQueryComponent from './cmEscalationQuery.component';
import cmEscalationQueryService from './cmEscalationQuery.svc';

let cmescalationquery = angular.module( 'cmescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmescalation.cmescalationquery', {
                "url":      '/cmescalationquery',
                "template": '<cmescalationquery></cmescalationquery>'
            } );
    } )
    .directive( 'cmescalationquery', cmEscalationQueryComponent )
    .factory( 'cmEscalationQueryService', cmEscalationQueryService.factory );

export default cmescalationquery;