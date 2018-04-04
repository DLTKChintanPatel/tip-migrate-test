'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import sfeTestInspectionComponent from './sfeTestInspection.component';
import sfeTestInspectionService from './sfeTestInspection.svc';
import SFEQueryPopup from '../../common/sfeQueryPopup/sfeQueryPopup';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';

let sfeTestInspection = angular.module('sfeTestInspection', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'sfequerypopup'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfetestinspection', {
                url: '/sfetestinspection',
                template: '<sfetestinspection></sfetestinspection>'
            });
    })
.directive('sfetestinspection', sfeTestInspectionComponent)
.factory('sfeTestInspectionService', sfeTestInspectionService.factory);

export default sfeTestInspection;