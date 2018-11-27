// LINT_TAG BF4E0C593366A9EA2B99119FAC7900F30D8D2AC7E2D47AE32A79160B2CFC542E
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