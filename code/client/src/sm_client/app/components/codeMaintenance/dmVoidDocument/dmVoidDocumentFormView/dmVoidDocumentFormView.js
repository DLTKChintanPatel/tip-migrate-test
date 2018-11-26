// LINT_TAG CF85094AEB3D8EA46E1CEC594EAC5F2F4439E37C7351AA1033F223DDCD2FD543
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