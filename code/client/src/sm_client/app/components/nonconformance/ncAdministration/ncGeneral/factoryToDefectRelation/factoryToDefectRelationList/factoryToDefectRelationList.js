// LINT_TAG D060FC3E0585DC65F5DD8A1C88E7BE70984A9D1CDBBF9CDE700C71DBFF8012A9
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