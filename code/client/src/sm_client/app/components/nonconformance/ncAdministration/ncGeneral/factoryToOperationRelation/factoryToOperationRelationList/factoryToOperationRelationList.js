// LINT_TAG 6419DBD92A321225BBE8E5A40DCB3FD153BDFE828DD7B00663E63594CB2D04E9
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