// LINT_TAG BF522E4E32DDE21F03C2E1FB4A7F3CCAD1B7B0C7651A0809C7FBD4A328601E64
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