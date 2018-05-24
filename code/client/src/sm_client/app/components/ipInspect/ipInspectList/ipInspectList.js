'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ipInspectListComponent from './ipInspectList.component';
import ipInspectListService from './ipInspectList.svc';
import itemMasterControlForm from '../../common/itemMasterControlForm/itemMasterControlForm';
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let ipInspectList = angular.module('ipinspectlist', [
	'ui.router','dx','ngSanitize','app.common', 'grid','itemmastercontrolform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.ipinspectlist', {
                url: '/ipinspectlist',
                template: '<ipinspectlist></ipinspectlist>'
            });
    })
.directive('ipinspectlist', ipInspectListComponent)
.factory('ipInspectListService', ipInspectListService.factory);

export default ipInspectList;