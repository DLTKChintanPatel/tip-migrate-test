// LINT_TAG F00728938985B2CC62E04E9A10522ABB5FFDCCCB26912AB592149DBA40DFADDC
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