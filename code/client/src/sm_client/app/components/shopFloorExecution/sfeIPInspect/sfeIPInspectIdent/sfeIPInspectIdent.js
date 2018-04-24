'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import sfeIPInspectIdentComponent from './sfeIPInspectIdent.component';
import sfeIPInspectIdentService from './sfeIPInspectIdent.svc';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let sfeIPInspectIdent = angular.module('sfeIPInspectIdent', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectident', {
                url: '/sfeipinspectident',
                template: '<sfeipinspectident></sfeipinspectident>'
            });
    })
.directive('sfeipinspectident', sfeIPInspectIdentComponent)
.factory('sfeIPInspectIdentService', sfeIPInspectIdentService.factory);

export default sfeIPInspectIdent;