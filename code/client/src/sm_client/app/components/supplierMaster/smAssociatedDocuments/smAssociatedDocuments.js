'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smAssociatedDocumentsComponent from './smAssociatedDocuments.component';
import smAssociatedDocumentsService from './smAssociatedDocuments.svc';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import attachmentBarModule from '../../documentBar/documentBar';

let smAssociatedDocuments = angular.module('smAssociatedDocuments', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'ui.bootstrap', 'documentBar'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smassociateddocuments', {
                url: '/smassociateddocuments',
                template: '<smassociateddocuments></smassociateddocuments>'
            });
    })
.directive('smassociateddocuments', smAssociatedDocumentsComponent)
.factory('smAssociatedDocumentsService', smAssociatedDocumentsService.factory);

export default smAssociatedDocuments;