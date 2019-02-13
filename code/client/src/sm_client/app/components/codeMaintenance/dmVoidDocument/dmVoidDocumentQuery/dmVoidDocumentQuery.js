// LINT_TAG 4ED3E59A0F803797C6A667C69D9DDCC709C4A54148415AACC363F0A6DDFB0845
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmVoidDocumentQueryComponent from './dmVoidDocumentQuery.component';
import dmVoidDocumentQueryService from './dmVoidDocumentQuery.svc';
import  openDMCategoryFindForm  from '../../../common/dmCategoryFindForm/dmCategoryFindForm';
import  dmNumberFindForm  from '../../../common/dmNumberFindForm/dmNumberFindForm';
import  openDepartmentFindForm from '../../../common/departmentFindForm/departmentFindForm';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import reassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
let dmvoiddocumentquery = angular.module( 'dmvoiddocumentquery', [
    'ui.router',
    'ui.bootstrap', openDMCategoryFindForm.name, dmNumberFindForm.name, openDepartmentFindForm.name, loginIdFindForm.name, reassigneeFindForm.name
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