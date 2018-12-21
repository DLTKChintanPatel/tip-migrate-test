// LINT_TAG 66E26976271ADFAD63FE645B4835567806C5872A354B49F1EAF297EEECDD6B89
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import DMVoidDocumentComponent from './dmVoidDocument.component.js';
import DMVoidDocumentDomain from './dmVoidDocument.domain';
import DMVoidDocumentService from './dmVoidDocument.svc';
import 'angular-ui-sortable';
import dmVoidDocumentQuery from './dmVoidDocumentQuery/dmVoidDocumentQuery';
import dmVoidDocumentList from './dmVoidDocumentList/dmVoidDocumentList';
import dmVoidDocumentForm from './dmVoidDocumentForm/dmVoidDocumentForm';

let dmVoidDocument = angular.module( 'app.dmvoiddocument', [
    'ui.router',
    'ui.bootstrap',
    dmVoidDocumentQuery.name,
    dmVoidDocumentList.name,
    dmVoidDocumentForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmvoiddocument', {
                "abstract": true,
                "url":      '/dmvoiddocument',
                "template": '<dmvoiddocument></dmvoiddocument>'
            } );
    } )
    .directive( 'dmvoiddocument', DMVoidDocumentComponent )
    .factory( 'dmvoiddocumentdomain', DMVoidDocumentDomain.factory )
    .factory( 'dmvoiddocumentservice', DMVoidDocumentService.factory );
export default dmVoidDocument;