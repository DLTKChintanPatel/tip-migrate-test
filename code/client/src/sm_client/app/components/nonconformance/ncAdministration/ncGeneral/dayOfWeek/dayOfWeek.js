// LINT_TAG 9BEE5401E4CCAFDE918D35AEFBB2CD939FD0F15455EEC21A271D31433745A533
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