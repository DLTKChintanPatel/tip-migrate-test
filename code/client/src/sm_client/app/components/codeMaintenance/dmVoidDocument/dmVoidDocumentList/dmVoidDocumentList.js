// LINT_TAG ECC74AA55B0E1EAE38183E0E7C90EBEABA6636D825ED78C38795E59A5D9E3E27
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