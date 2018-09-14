// LINT_TAG 5BEDB6F3EB8455466F1426595746E329FEF0B8DA3898F42A450AABC847ED3421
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