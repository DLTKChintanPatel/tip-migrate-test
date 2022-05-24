// LINT_TAG EE84721AD777F635C70F0C5FBE004E48486BD9BC22727EDC9010CFB291B5BEA9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
