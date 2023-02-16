// LINT_TAG 5898FC3AC15D3159C9F2E032EDB3457C9FC07F3960FE32799C1B330DC3164DF4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipInspectListComponent from './ipInspectList.component';
import ipInspectListService from './ipInspectList.service';
import itemMasterControlForm from '../../common/itemMasterControlForm/itemMasterControlForm';
import queryBuilder from "../../common/queryBuilder/queryBuilder";
// import SFEQueryPopup from '../../../common/sfeQueryPopup/sfeQueryPopup';  , 'sfequerypopup'
// import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let ipInspectList = angular.module('ipinspectlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'itemmastercontrolform', queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.ipinspectlist', {
                "url":      '/ipinspectlist',
                "template": '<ipinspectlist></ipinspectlist>',
                "params":   { "data": null }
            });
    })
    .directive('ipinspectlist', ipInspectListComponent)
    .factory('ipInspectListService', ipInspectListService.factory);

export default ipInspectList;
