'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import sfeIPInspectResultComponent from './sfeIPInspectResult.component';
import sfeIPInspectResultService from './sfeIPInspectResult.svc';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let sfeIPInspectResult = angular.module('sfeIPInspectResult', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectresult', {
                url: '/sfeipinspectresult',
                template: '<sfeipinspectresult></sfeipinspectresult>'
            });
    })
.directive('sfeipinspectresult', sfeIPInspectResultComponent)
.factory('sfeIPInspectResultService', sfeIPInspectResultService.factory);

export default sfeIPInspectResult;