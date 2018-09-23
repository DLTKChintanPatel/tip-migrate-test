// LINT_TAG 3C979B650BD1E8C37E3C85375ADC74434A30606DD986DE9DDF3A12D35A6E87E0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToOperationRelationListComponent from './factoryToOperationRelationList.component';
import factoryToOperationRelationListService from './factoryToOperationRelationList.svc';

let factorytooperationrelationlist = angular.module( 'factorytooperationrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytooperationrelation.factorytooperationrelationlist', {
                //"abstract": true,
                "url":      '/factorytooperationrelationlist',
                "template": '<factorytooperationrelationlist></factorytooperationrelationlist>'
            } );
    } )
    .directive( 'factorytooperationrelationlist', factoryToOperationRelationListComponent )
    .factory( 'factoryToOperationRelationListService', factoryToOperationRelationListService.factory );
export default factorytooperationrelationlist;