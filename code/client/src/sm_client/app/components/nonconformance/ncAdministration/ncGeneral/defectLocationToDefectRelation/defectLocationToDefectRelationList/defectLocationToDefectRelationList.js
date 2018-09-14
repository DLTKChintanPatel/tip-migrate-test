// LINT_TAG D56EAB1BCCA357E3A8CD61CC0616AFFC6E77D3EFE3C98AA4CCC438A70BCA0470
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