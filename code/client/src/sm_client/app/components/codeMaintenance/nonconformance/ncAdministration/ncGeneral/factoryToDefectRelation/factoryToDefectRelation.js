// LINT_TAG 91C90041AAB4E071EC445700695D570BA4C7603CC4BF9E7CB248BDB5D136B04D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDefectRelationComponent from './factoryToDefectRelation.component.js';
import factoryToDefectRelationDomain from './factoryToDefectRelation.domain';
import factoryToDefectRelationService from './factoryToDefectRelation.svc';
import 'angular-ui-sortable';
import factoryToDefectRelationQuery from './factoryToDefectRelationQuery/factoryToDefectRelationQuery';
import factoryToDefectRelationList from './factoryToDefectRelationList/factoryToDefectRelationList';
import factoryToDefectRelationDefectCode from './factoryToDefectRelationDefectCode/factoryToDefectRelationDefectCode';



let factoryToDefectRelation = angular.module( 'app.factorytodefectrelation', [
    'ui.router',
    'ui.bootstrap',
    factoryToDefectRelationList.name,
    factoryToDefectRelationQuery.name,
    factoryToDefectRelationDefectCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodefectrelation', {
                "abstract": true,
                "url":      '/factorytodefectrelation',
                "template": '<factorytodefectrelation></factorytodefectrelation>'
            } );
    } )
    .directive( 'factorytodefectrelation', factoryToDefectRelationComponent )
    .factory( 'factorytodefectrelationdomain', factoryToDefectRelationDomain.factory )
    .factory( 'factorytodefectrelationservice', factoryToDefectRelationService.factory );
export default factoryToDefectRelation;