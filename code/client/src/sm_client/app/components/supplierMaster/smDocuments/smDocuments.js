'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smDocumentsComponent from './smDocuments.component';
import smDocumentsService from './smDocuments.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let smDocuments = angular.module('smDocuments', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smdocuments', {
                url: '/smdocuments',
                template: '<smdocuments></smdocuments>',
                params: { 
                    smType : null   //Used on create of new CA
                },
            });
    })
.directive('smdocuments', smDocumentsComponent)
.factory('smDocumentsService', smDocumentsService.factory);

export default smDocuments;