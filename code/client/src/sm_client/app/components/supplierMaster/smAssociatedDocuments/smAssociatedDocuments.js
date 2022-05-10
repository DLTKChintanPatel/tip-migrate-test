// LINT_TAG 86B02B16F79EBC2F21EB5B84B1D8F3750A340B757722E4199F8EE479FE08E717
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smAssociatedDocumentsComponent from './smAssociatedDocuments.component';
import smAssociatedDocumentsService from './smAssociatedDocuments.svc';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import dmDocumentFindForm from '../../common/dmDocumentFindForm/dmDocumentFindForm';
import messageDialogboxService from '../../messageDialogBox/messageDialogBox';

let smAssociatedDocuments = angular.module('smAssociatedDocuments', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'ui.bootstrap', dmDocumentFindForm.name, messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smassociateddocuments', {
                "url":      '/smassociateddocuments',
                "template": '<smassociateddocuments></smassociateddocuments>'
            });
    })
    .directive('smassociateddocuments', smAssociatedDocumentsComponent)
    .factory('smAssociatedDocumentsService', smAssociatedDocumentsService.factory);

export default smAssociatedDocuments;