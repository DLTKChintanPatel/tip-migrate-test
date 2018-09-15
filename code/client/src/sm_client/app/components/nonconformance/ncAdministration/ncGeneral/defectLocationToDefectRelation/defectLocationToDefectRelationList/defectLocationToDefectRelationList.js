// LINT_TAG EDD68C318F0C9447494B31CCD7611A6AE0213E6A26F2560EE7FEADB4010FA91D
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