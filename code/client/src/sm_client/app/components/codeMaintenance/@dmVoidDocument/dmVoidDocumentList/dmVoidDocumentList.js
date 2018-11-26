// LINT_TAG 1055FA0EFF7345B1FC89DBB456DC004EE078275B2A5E74EE50A25E26F7215B1A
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