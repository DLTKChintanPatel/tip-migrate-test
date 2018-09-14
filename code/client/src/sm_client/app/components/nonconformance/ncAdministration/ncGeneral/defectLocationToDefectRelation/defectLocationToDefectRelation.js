// LINT_TAG 441E23AFB6EC1B630443D1E2EC428E53CAE7CD162E6B5501996DD1A2AB648BE1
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