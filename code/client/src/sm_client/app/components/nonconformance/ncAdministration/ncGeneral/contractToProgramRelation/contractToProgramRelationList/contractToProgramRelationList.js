// LINT_TAG 8EC9278F97E283A763F56F4725F8D5A34A9D16F83A749145C7B451488497E092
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