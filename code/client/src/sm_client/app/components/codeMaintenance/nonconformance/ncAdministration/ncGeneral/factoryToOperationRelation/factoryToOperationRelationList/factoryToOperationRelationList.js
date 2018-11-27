// LINT_TAG 771905F01E55906BECA7B17720F8788DFC906805C4A9D6B37164DA8DC58C0135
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