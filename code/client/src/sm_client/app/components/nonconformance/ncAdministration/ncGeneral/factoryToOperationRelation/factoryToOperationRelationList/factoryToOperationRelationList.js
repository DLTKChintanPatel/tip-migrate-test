// LINT_TAG 976F13615D7408A964E74034E4DFB705605D1CB2C39B725F90ABD52AAF0971DE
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