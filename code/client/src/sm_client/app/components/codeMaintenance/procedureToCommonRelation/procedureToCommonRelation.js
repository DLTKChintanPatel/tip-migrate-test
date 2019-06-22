// LINT_TAG DAD6EA3BDC285387A90BDFC667B7F2D28EF165CBB443C58F90477102FBD256DB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import procedureToCommonRelationComponent from './procedureToCommonRelation.component.js';
import procedureToCommonRelationDomain from './procedureToCommonRelation.domain';
import procedureToCommonRelationService from './procedureToCommonRelation.svc';
import 'angular-ui-sortable';
import procedureToCommonRelationQuery from './procedureToCommonRelationQuery/procedureToCommonRelationQuery';
import procedureToCommonRelationList from './procedureToCommonRelationList/procedureToCommonRelationList';
import procedureToCommonRelationFormView from './procedureToCommonRelationFormView/procedureToCommonRelationFormView';


let procedureToCommonRelation = angular.module( 'app.proceduretocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    procedureToCommonRelationList.name,
    procedureToCommonRelationQuery.name,
    procedureToCommonRelationFormView.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation', {
                "abstract": true,
                "url":      '/proceduretocommonrelation',
                "template": '<proceduretocommonrelation></proceduretocommonrelation>'
            } );
    } )
    .directive( 'proceduretocommonrelation', procedureToCommonRelationComponent )
    .factory( 'proceduretocommonrelationdomain', procedureToCommonRelationDomain.factory )
    .factory( 'proceduretocommonrelationservice', procedureToCommonRelationService.factory );
export default procedureToCommonRelation;