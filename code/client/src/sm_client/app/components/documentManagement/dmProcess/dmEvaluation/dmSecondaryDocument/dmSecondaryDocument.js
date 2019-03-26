// LINT_TAG 4E7A550E6ACA5FADDF32E4934265F97568595E053CC65705F282E60A9A873D49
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