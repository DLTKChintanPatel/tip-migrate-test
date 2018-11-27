// LINT_TAG 89B42B672D62964FA0D7C8164504CABD4E3D37392571096C5AE21B64B4460EC0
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