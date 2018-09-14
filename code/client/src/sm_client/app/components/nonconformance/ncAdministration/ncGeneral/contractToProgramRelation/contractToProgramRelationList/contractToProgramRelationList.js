// LINT_TAG B6D6549BB73A532C59DF0FA14813413CB22757E38C0EE693C6B2A3BF5D814C6B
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