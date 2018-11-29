// LINT_TAG AC3262843757663C604544FA6EBDEC0FAA4608B3BA05CF82B5F3F8F4BC8BDF41
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../grid/grid';
import riMaintainLocByInspectionDetailComponent from './riMaintainLocByInspectionDetail.component';
import riMaintainLocByInspectionDetailService from './riMaintainLocByInspectionDetail.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import WarehouseFindForm from '../../../../common/warehouseFindForm/warehouseFindForm';

let riMaintainLocByInspectionDetail = angular.module('riMaintainLocByInspectionDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid', LocationFindForm.name, WarehouseFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintainlocbyinspection.rimaintainlocbyinspectiondetail', {
                url: '/rimaintainlocbyinspectiondetail',
                params: {
                    redirectToState: null
                },
                template: '<rimaintainlocbyinspectiondetail></rimaintainlocbyinspectiondetail>'
            });
    })
.directive('rimaintainlocbyinspectiondetail', riMaintainLocByInspectionDetailComponent)
.factory('riMaintainLocByInspectionDetailService', riMaintainLocByInspectionDetailService.factory);

export default riMaintainLocByInspectionDetail;
