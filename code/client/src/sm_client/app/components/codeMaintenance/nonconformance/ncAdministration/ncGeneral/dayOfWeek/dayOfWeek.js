// LINT_TAG FBA5D785676C427EE3B821E18367FEEE6BDADF912DB22BFF19054A2438069B00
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