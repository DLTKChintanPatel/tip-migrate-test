// LINT_TAG 5438132B25235B2D5778E36D1D3D17122C4A1EF00C18CFFB4E3477A30F8FA226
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