// LINT_TAG 3B2A80AD90DC5949BAA494AA44FDB6EC3C01BF1D50768D8DC59B53F51DB4CDB6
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