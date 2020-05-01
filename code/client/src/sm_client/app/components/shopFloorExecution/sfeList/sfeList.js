'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import sfeListComponent from './sfeList.component';
import sfeListService from './sfeList.svc';
import SFEQueryPopup from '../../common/sfeQueryPopup/sfeQueryPopup';
import ConditionFormat from '../../common/conditionFormat/conditionFormat';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';

let sfeList = angular.module('sfeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'sfequerypopup', 'conditionformat'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfelist', {
                url: '/sfelist',
                template: '<sfelist></sfelist>'
            });
    })
.directive('sfelist', sfeListComponent)
.factory('sfeListService', sfeListService.factory);

export default sfeList;