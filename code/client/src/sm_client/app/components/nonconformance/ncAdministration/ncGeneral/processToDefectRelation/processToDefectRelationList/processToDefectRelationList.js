// LINT_TAG E5AC22EA55FE03B10D5E16528F506D7C4D22818BE367D3F1E91215348A736027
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