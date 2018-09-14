// LINT_TAG 941D4517D3E1BD79D0CDDCC6AE4115AB5B38CD3EBFE372CC6AC0485A8ED7577C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import defectLocationToDefectRelationListComponent from './defectLocationToDefectRelationList.component';
import defectLocationToDefectRelationListService from './defectLocationToDefectRelationList.svc';

let defectlocationtodefectrelationlist = angular.module( 'defectlocationtodefectrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defectlocationtodefectrelation.defectlocationtodefectrelationlist', {
                //"abstract": true,
                "url":      '/defectlocationtodefectrelationlist',
                "template": '<defectlocationtodefectrelationlist></defectlocationtodefectrelationlist>'
            } );
    } )
    .directive( 'defectlocationtodefectrelationlist', defectLocationToDefectRelationListComponent )
    .factory( 'defectLocationToDefectRelationListService', defectLocationToDefectRelationListService.factory );
export default defectlocationtodefectrelationlist;