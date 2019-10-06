// LINT_TAG 560BEB2C98949EE1B7D95A1E597CB98E16BDA0B787FD0F362E2A07BD1F6B7134
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmAssociatedChildDocumentComponent from './dmAssociatedChildDocument.component';
import dmAssociatedChildDocumentService from './dmAssociatedChildDocument.svc';
// import locationFindFormModule from '../../../../common/locationFindForm/locationFindForm';
// import reassigneeFindFormModule from '../../../../common/reassigneeFindForm/reassigneeFindForm';
import  dmNumberFindForm  from '../../../../common/dmNumberFindForm/dmNumberFindForm';
let dmAssociatedChildDocument = angular.module('dmAssociatedChildDocument', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // locationFindFormModule.name,
    // reassigneeFindFormModule.name,
    dmNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmevaluation.dmassociatedchilddocument', {
                "url":      '/dmassociatedchilddocument',
                "template": '<dmassociatedchilddocument></dmassociatedchilddocument>'
            });
    })
    .directive('dmassociatedchilddocument', dmAssociatedChildDocumentComponent)
    .factory('dmAssociatedChildDocumentService', dmAssociatedChildDocumentService.factory);

export default dmAssociatedChildDocument;
