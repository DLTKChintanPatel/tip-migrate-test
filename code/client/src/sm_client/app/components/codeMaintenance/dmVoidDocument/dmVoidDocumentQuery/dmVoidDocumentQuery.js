// LINT_TAG 1539F20B74EEEC10A2C02D0E88AEC72C8EF0C3B5F53D9B8EE66FD9B2CA5EFDE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmVoidDocumentQueryComponent from './dmVoidDocumentQuery.component';
import dmVoidDocumentQueryService from './dmVoidDocumentQuery.svc';
import  openNcNumberFindForm  from '../../../common/nonconformanceFindForm/nonconformanceFindForm';
import  openDMCategoryFindForm  from '../../../common/dmCategoryFindForm/dmCategoryFindForm';
import  dmNumberFindForm  from '../../../common/dmNumberFindForm/dmNumberFindForm';
let dmvoiddocumentquery = angular.module( 'dmvoiddocumentquery', [
    'ui.router',
    'ui.bootstrap', openDMCategoryFindForm.name, dmNumberFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmvoiddocument.dmvoiddocumentquery', {
                //"abstract": true,
                "url":      '/dmvoiddocumentquery',
                "template": '<dmvoiddocumentquery></dmvoiddocumentquery>'
            } );
    } )
    .directive( 'dmvoiddocumentquery', dmVoidDocumentQueryComponent )
    .factory( 'dmVoidDocumentQueryService', dmVoidDocumentQueryService.factory );
export default dmvoiddocumentquery;