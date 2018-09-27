// LINT_TAG 2D4F5B71ADCD214A38398171A34AB9BED1C089EE3DA3212B7BA3D81569012D6C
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