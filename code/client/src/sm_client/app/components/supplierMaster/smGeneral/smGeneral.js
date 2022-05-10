'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smGeneralComponent from './smGeneral.component';
import smGeneralService from './smGeneral.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';

let smGeneral = angular.module('smGeneral', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smgeneral', {
                url: '/smgeneral',
                template: '<smgeneral></smgeneral>',
                params: { 
                    smType : null   //Used on create of new CA
                },
            });
    })
.directive('smgeneral', smGeneralComponent)
.factory('smGeneralService', smGeneralService.factory);

export default smGeneral;