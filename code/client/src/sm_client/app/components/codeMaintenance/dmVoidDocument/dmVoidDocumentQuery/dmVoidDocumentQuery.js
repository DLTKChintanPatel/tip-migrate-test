// LINT_TAG 1AB5D4AB1ABAB80530E7F6EA960048ECDAB41A842AEF0277E5971E1801A50C44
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
import  openDepartmentFindForm from '../../../common/departmentFindForm/departmentFindForm';
let dmvoiddocumentquery = angular.module( 'dmvoiddocumentquery', [
    'ui.router',
    'ui.bootstrap', openDMCategoryFindForm.name, dmNumberFindForm.name, openDepartmentFindForm.name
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