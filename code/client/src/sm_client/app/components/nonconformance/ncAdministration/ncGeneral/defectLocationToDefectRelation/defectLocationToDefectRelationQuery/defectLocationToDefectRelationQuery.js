// LINT_TAG B8C51A121BAA68B0BB27228DF5E615ECABEC4C4E8F16ECA3F7EC525D3E4924AA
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