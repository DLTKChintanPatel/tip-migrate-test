// LINT_TAG 5B3CFE19437AF82B322E750F38F56717BC6884DCCB662577BC4FC1C8E48621BF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDefectRelationListComponent from './factoryToDefectRelationList.component';
import factoryToDefectRelationListService from './factoryToDefectRelationList.svc';

let factorytodefectrelationlist = angular.module( 'factorytodefectrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodefectrelation.factorytodefectrelationlist', {
                //"abstract": true,
                "url":      '/factorytodefectrelationlist',
                "template": '<factorytodefectrelationlist></factorytodefectrelationlist>'
            } );
    } )
    .directive( 'factorytodefectrelationlist', factoryToDefectRelationListComponent )
    .factory( 'factoryToDefectRelationListService', factoryToDefectRelationListService.factory );
export default factorytodefectrelationlist;