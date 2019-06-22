// LINT_TAG 74C193F38AA7BA651DD3F04A0DA3F5F034CFB68538999872ABBB11DB6A9F9192
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToProgramRelationListComponent from './contractToProgramRelationList.component';
import contractToProgramRelationListService from './contractToProgramRelationList.svc';

let contracttoprogramrelationlist = angular.module( 'contracttoprogramrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttoprogramrelation.contracttoprogramrelationlist', {
                //"abstract": true,
                "url":      '/contracttoprogramrelationlist',
                "template": '<contracttoprogramrelationlist></contracttoprogramrelationlist>'
            } );
    } )
    .directive( 'contracttoprogramrelationlist', contractToProgramRelationListComponent )
    .factory( 'contractToProgramRelationListService', contractToProgramRelationListService.factory );
export default contracttoprogramrelationlist;