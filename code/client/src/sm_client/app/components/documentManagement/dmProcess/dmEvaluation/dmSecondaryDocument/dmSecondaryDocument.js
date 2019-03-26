// LINT_TAG 1CD2EAC685F2AB2645D62C2486E8F50FA5724B726BE75EF8D8D87848111ED8F6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmSecondaryDocumentComponent from './dmSecondaryDocument.component';
import dmSecondaryDocumentService from './dmSecondaryDocument.svc';

let dmsecondarydocument = angular.module( 'dmsecondarydocument', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.documentmanagement.dmprocess.dmevaluation.dmsecondarydocument', {
                //"abstract": true,
                "url":      '/dmsecondarydocument',
                "template": '<dmsecondarydocument></dmsecondarydocument>'
            } );
    } )
    .directive( 'dmsecondarydocument', dmSecondaryDocumentComponent )
    .factory( 'dmSecondaryDocumentService', dmSecondaryDocumentService.factory );
export default dmsecondarydocument;