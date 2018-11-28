// LINT_TAG 3117FB6EDB6884BB1BA376DA7EC9131DE73246A797E2FA3E2E0A24173E7D8B77
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import defectLocationToDefectRelationQueryComponent from './defectLocationToDefectRelationQuery.component';
import defectLocationToDefectRelationQueryService from './defectLocationToDefectRelationQuery.svc';
import defectLocationFindForm from '../../../../../common/defectLocationFindForm/defectLocationFindForm';

let defectlocationtodefectrelationquery = angular.module( 'defectlocationtodefectrelationquery', [
    'ui.router','ui.bootstrap','defectlocationfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defectlocationtodefectrelation.defectlocationtodefectrelationquery', {
                //"abstract": true,
                "url":      '/defectlocationtodefectrelationquery',
                "template": '<defectlocationtodefectrelationquery></defectlocationtodefectrelationquery>'
            } );
    } )
    .directive( 'defectlocationtodefectrelationquery', defectLocationToDefectRelationQueryComponent )
    .factory( 'defectLocationToDefectRelationQueryService', defectLocationToDefectRelationQueryService.factory );
export default defectlocationtodefectrelationquery;