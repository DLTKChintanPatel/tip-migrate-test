// LINT_TAG 36669C8EABB31E433FCC84922A06594E35CBA25AF388822891835C434A044770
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