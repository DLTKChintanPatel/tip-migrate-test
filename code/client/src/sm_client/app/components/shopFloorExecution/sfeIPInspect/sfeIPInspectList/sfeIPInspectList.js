'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import sfeIPInspectListComponent from './sfeIPInspectList.component';
import sfeIPInspectListService from './sfeIPInspectList.svc';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let sfeIPInspectList = angular.module('sfeIPInspectList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectlist', {
                url: '/sfeipinspectlist',
                template: '<sfeipinspectlist></sfeipinspectlist>'
            });
    })
.directive('sfeipinspectlist', sfeIPInspectListComponent)
.factory('sfeIPInspectListService', sfeIPInspectListService.factory);

export default sfeIPInspectList;