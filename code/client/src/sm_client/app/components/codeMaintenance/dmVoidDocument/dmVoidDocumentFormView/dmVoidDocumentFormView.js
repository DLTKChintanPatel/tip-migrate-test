// LINT_TAG 7FD07FED621BE04954E79B1D9C0DCAE58CCC7E1E8DFA9F4A1E8F10E0846D1393
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmVoidDocumentFormViewComponent from './dmVoidDocumentFormView.component';
import dmVoidDocumentFormViewService from './dmVoidDocumentFormView.svc';
import Loginidfindform from '../../../common/loginIdFindForm/loginIdFindForm';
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