// LINT_TAG EC415CC3B43471EEB9EE7220EB262EA9A88F139061A352F4A6B62A0615F2E889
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
import queryBuilder from "../../common/queryBuilder/queryBuilder";
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let ipInspectList = angular.module('ipinspectlist', [
	'ui.router','dx','ngSanitize','app.common', 'grid','itemmastercontrolform', queryBuilder.name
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