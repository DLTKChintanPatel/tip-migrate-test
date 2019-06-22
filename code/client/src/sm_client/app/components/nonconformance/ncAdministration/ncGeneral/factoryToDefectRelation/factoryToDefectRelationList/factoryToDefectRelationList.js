// LINT_TAG 870402AC5D7DE8E82D8113805F07EC77849E9A4B73634EA885C09BC55A12B86C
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