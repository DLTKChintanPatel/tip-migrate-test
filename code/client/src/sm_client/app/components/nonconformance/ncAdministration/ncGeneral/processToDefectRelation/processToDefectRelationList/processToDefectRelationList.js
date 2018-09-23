// LINT_TAG B7DDE94757E4C86547B6E82C6D6B86E905C8C0575EFCF3BB34EF467910F8C16D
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