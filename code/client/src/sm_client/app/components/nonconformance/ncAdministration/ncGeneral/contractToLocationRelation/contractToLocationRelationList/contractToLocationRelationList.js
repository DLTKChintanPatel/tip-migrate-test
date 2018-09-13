'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToLocationRelationListComponent from './contractToLocationRelationList.component';
import contractToLocationRelationListService from './contractToLocationRelationList.svc';

let contracttolocationrelationlist = angular.module( 'contracttolocationrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttolocationrelation.contracttolocationrelationlist', {
                //"abstract": true,
                "url":      '/contracttolocationrelationlist',
                "template": '<contracttolocationrelationlist></contracttolocationrelationlist>'
            } );
    } )
    .directive( 'contracttolocationrelationlist', contractToLocationRelationListComponent )
    .factory( 'contractToLocationRelationListService', contractToLocationRelationListService.factory );
export default contracttolocationrelationlist;