// LINT_TAG 1A360C7031A3BC4CD68A873FCEB99B2A0E04E50C55B26F840FA3167BDEE98894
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