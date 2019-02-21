// LINT_TAG 1539F20B74EEEC10A2C02D0E88AEC72C8EF0C3B5F53D9B8EE66FD9B2CA5EFDE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmSecondaryDocumentComponent from './dmSecondaryDocument.component';
import dmSecondaryDocumentService from './dmSecondaryDocument.svc';
import  openNcNumberFindForm  from '../../../../common/nonconformanceFindForm/nonconformanceFindForm';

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