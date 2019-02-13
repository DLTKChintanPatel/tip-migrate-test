// LINT_TAG A2EB69C2A2B2EBE133D694B9D7C5C5EF82C4546E21DF18DB69FB22EE4B8C5DFE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmVoidDocumentFormViewComponent from './dmVoidDocumentFormView.component';
import dmVoidDocumentFormViewService from './dmVoidDocumentFormView.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let dmvoiddocumentformview = angular.module( 'dmvoiddocumentformview', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmvoiddocument.dmvoiddocumentformview', {
                //"abstract": true,
                "url":      '/dmvoiddocumentformview',
                "template": '<dmvoiddocumentformview></dmvoiddocumentformview>'
            } );
    } )
    .directive( 'dmvoiddocumentformview', dmVoidDocumentFormViewComponent )
    .factory( 'dmVoidDocumentFormViewService', dmVoidDocumentFormViewService.factory );
export default dmvoiddocumentformview;