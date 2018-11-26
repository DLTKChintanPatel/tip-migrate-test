// LINT_TAG D010BD174189FAA3883B7EF0819BB744FD4112F6A5515376CF309E3383D6EE0D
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