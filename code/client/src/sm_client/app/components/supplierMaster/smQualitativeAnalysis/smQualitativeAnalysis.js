'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smQAComponent from './smQualitativeAnalysis.component';
import smQAService from './smQualitativeAnalysis.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let smQualitativeAnalysis = angular.module('smQualitativeAnalysis', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smqualitativeanalysis', {
                url: '/smqualitativeanalysis',
                template: '<smqualitativeanalysis></smqualitativeanalysis>',
                // params: { 
                //     smType : null   //Used on create of new CA
                // },
            });
    })
.directive('smqualitativeanalysis', smQAComponent)
.factory('smQAService', smQAService.factory);

export default smQualitativeAnalysis;