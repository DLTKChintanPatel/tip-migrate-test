// LINT_TAG FF5EB8A63C96ED8BC6E06B4218700B32AD0B58BA6B1C07DD5505EDB7FF72F9FD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
