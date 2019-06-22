// LINT_TAG F28348C2A78D2CD260E4ED5EADE480A8BC1B0B142D80280CE319074A5BC18B36
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmVoidDocumentComponent from './dmVoidDocument.component.js';
import dmVoidDocumentDomain from './dmVoidDocument.domain';
import dmVoidDocumentService from './dmVoidDocument.svc';
import 'angular-ui-sortable';
import dmVoidDocumentQuery from './dmVoidDocumentQuery/dmVoidDocumentQuery';
import dmVoidDocumentList from './dmVoidDocumentList/dmVoidDocumentList';
import dmVoidDocumentFormView from './dmVoidDocumentFormView/dmVoidDocumentFormView';



let dmVoidDocument = angular.module( 'app.dmvoiddocument', [
    'ui.router',
    'ui.bootstrap',
    dmVoidDocumentList.name,
    dmVoidDocumentQuery.name,
    dmVoidDocumentFormView.name
    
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
    .directive( 'dmvoiddocument', dmVoidDocumentComponent )
    .factory( 'dmvoiddocumentdomain', dmVoidDocumentDomain.factory )
    .factory( 'dmvoiddocumentservice', dmVoidDocumentService.factory );
export default dmVoidDocument;