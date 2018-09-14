// LINT_TAG 66453BCC74353FEBC905012C65AE965D9F07AA3EF4203C5DD3DC049480D00D92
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