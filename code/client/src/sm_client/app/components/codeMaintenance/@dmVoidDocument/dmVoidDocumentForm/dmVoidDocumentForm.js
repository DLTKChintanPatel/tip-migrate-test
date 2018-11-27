// LINT_TAG 795CE879356B5D22D489F36D7DBFE5D9A4EE169D0CD3CC6CD4A3CF6A97B7480D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import dmVoidDocumentFormComponent from './dmVoidDocumentForm.component';
import dmVoidDocumentFormService from './dmVoidDocumentForm.svc';

let dmvoiddocumentform = angular.module( 'dmvoiddocumentform', [
    'ui.router', 'ui.bootstrap', 'ngSanitize','app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmvoiddocument.dmvoiddocumentform', {
                //"abstract": true,
                "url":      '/dmvoiddocumentform',
                "template": '<dmvoiddocumentform></dmvoiddocumentform>'
            } );
    } )
    .directive( 'dmvoiddocumentform', dmVoidDocumentFormComponent )
    .factory( 'dmVoidDocumentFormService', dmVoidDocumentFormService.factory );
export default dmvoiddocumentform;