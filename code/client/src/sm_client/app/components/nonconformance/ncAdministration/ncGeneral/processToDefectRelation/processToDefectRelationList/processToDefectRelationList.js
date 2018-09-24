// LINT_TAG 8A136B903E02C0406E4BA2B4AC3DC9715322535BF0E50EADD43B6A816415681B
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