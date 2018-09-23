// LINT_TAG CB2171C77743274842AD3B018B48C2FAC296B3910F9F1A46F3523B385D45A122
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import processToDefectRelationListComponent from './processToDefectRelationList.component';
import processToDefectRelationListService from './processToDefectRelationList.svc';

let processtodefectrelationlist = angular.module( 'processtodefectrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.processtodefectrelation.processtodefectrelationlist', {
                //"abstract": true,
                "url":      '/processtodefectrelationlist',
                "template": '<processtodefectrelationlist></processtodefectrelationlist>'
            } );
    } )
    .directive( 'processtodefectrelationlist', processToDefectRelationListComponent )
    .factory( 'processToDefectRelationListService', processToDefectRelationListService.factory );
export default processtodefectrelationlist;