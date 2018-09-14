// LINT_TAG DF07E49253DC4E02C379E4E3FA66FFDB6D0CF78A93D5EC12622AB6640208D79F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import defectLocationToDefectRelationComponent from './defectLocationToDefectRelation.component.js';
import defectLocationToDefectRelationDomain from './defectLocationToDefectRelation.domain.js';
import defectLocationToDefectRelationService from './defectLocationToDefectRelation.svc.js';
import 'angular-ui-sortable';
import defectLocationToDefectRelationQuery from './defectLocationToDefectRelationQuery/defectLocationToDefectRelationQuery.js';
import defectLocationToDefectRelationList from './defectLocationToDefectRelationList/defectLocationToDefectRelationList.js';
import defectLocationToDefectRelationDefectCode from './defectLocationToDefectRelationDefectCode/defectLocationToDefectRelationDefectCode.js';



let defectLocationToDefectRelation = angular.module( 'app.defectlocationtodefectrelation', [
    'ui.router',
    'ui.bootstrap',
    defectLocationToDefectRelationList.name,
    defectLocationToDefectRelationQuery.name,
    defectLocationToDefectRelationDefectCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defectlocationtodefectrelation', {
                "abstract": true,
                "url":      '/defectlocationtodefectrelation',
                "template": '<defectlocationtodefectrelation></defectlocationtodefectrelation>'
            } );
    } )
    .directive( 'defectlocationtodefectrelation', defectLocationToDefectRelationComponent )
    .factory( 'defectlocationtodefectrelationdomain', defectLocationToDefectRelationDomain.factory )
    .factory( 'defectlocationtodefectrelationservice', defectLocationToDefectRelationService.factory );
export default defectLocationToDefectRelation;