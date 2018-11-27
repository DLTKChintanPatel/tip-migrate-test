// LINT_TAG 8B0CA957615F2CCE604D81839050C1119BB49BC0A9D9672209914AE4C1A58974
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dayOfWeekComponent from './dayOfWeek.component';
import dayOfWeekDomain from './dayOfWeek.domain';
import dayOfWeekService from './dayOfWeek.svc';
import 'angular-ui-sortable';



let dayOfWeek = angular.module( 'dayofweek', [
    'ui.router',
    'ui.bootstrap'
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dayofweek', {
                // "abstract": true,
                "url":      '/dayofweek',
                "template": '<dayofweek></dayofweek>'
            } );
    } )
    .directive( 'dayofweek', dayOfWeekComponent )
    .factory( 'dayofweekdomain', dayOfWeekDomain.factory )
    .factory( 'dayofweekservice', dayOfWeekService.factory );
export default dayOfWeek;