'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import sfeOperationsComponent from './sfeOperations.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import sfeOperationsService from './sfeOperations.svc';

let sfeOperations = angular.module('sfeOperations', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeoperations', {
                url: '/sfeoperations',
                template: '<sfeoperations></sfeoperations>'
            });
    })
.directive('sfeoperations', sfeOperationsComponent)
.factory('sfeOperationsService', sfeOperationsService.factory);

export default sfeOperations;