'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import sfeTestInspectListComponent from './sfeTestInspectList.component';
import sfeTestInspectListService from './sfeTestInspectList.svc';
import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let sfeTestInspectList = angular.module('sfeTestInspectList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'sfequerypopup'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfetestinspect.sfetestinspectlist', {
                url: '/sfetestinspectlist',
                template: '<sfetestinspectlist></sfetestinspectlist>'
            });
    })
.directive('sfetestinspectlist', sfeTestInspectListComponent)
.factory('sfeTestInspectListService', sfeTestInspectListService.factory);

export default sfeTestInspectList;