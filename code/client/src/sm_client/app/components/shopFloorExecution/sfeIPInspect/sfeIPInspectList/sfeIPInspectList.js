'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import sfeIpInspectListComponent from './sfeIpInspectList.component';
import sfeIpInspectListService from './sfeIpInspectList.svc';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let sfeIpInspectList = angular.module('sfeIpInspectList', [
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
.directive('sfeipinspectlist', sfeIpInspectListComponent)
.factory('sfeIpInspectListService', sfeIpInspectListService.factory);

export default sfeIpInspectList;