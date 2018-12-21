// LINT_TAG 441D0E8F9872C69E83CA7592652B0CC8DDBF0ADC8AEBA653ECA5D2D9D57C3E78
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmVoidDocumentListComponent from './dmVoidDocumentList.component';
import dmVoidDocumentListService from './dmVoidDocumentList.svc';

let dmvoiddocumentlist = angular.module( 'dmvoiddocumentlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmvoiddocument.dmvoiddocumentlist', {
                //"abstract": true,
                "url":      '/dmvoiddocumentlist',
                "template": '<dmvoiddocumentlist></dmvoiddocumentlist>'
            } );
    } )
    .directive( 'dmvoiddocumentlist', dmVoidDocumentListComponent )
    .factory( 'dmVoidDocumentListService', dmVoidDocumentListService.factory );
export default dmvoiddocumentlist;