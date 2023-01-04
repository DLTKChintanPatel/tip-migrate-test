'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';
import dmReleasedDocumentComponent from './dmReleasedDocument.component';
import dmReleasedDocumentService from './dmReleasedDocument.svc';

let dmReleasedDocument = angular.module('dmReleasedDocument', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'treeList'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmreleaseddocument', {
                url: '/dmreleaseddocument',
                template: '<dmreleaseddocument></dmreleaseddocument>'
            });
    })
.directive('dmreleaseddocument', dmReleasedDocumentComponent)
.factory('dmReleasedDocumentService', dmReleasedDocumentService.factory);

export default dmReleasedDocument;