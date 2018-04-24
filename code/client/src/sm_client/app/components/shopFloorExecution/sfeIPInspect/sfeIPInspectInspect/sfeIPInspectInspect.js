'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import sfeIPInspectInspectComponent from './sfeIPInspectInspect.component';
import sfeIPInspectInspectService from './sfeIPInspectInspect.svc';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let sfeIPInspectInspect = angular.module('sfeIPInspectInspect', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectinspect', {
                url: '/sfeipinspectinspect',
                template: '<sfeipinspectinspect></sfeipinspectinspect>'
            });
    })
.directive('sfeipinspectinspect', sfeIPInspectInspectComponent)
.factory('sfeIPInspectInspectService', sfeIPInspectInspectService.factory);

export default sfeIPInspectInspect;