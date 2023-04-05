'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import auditSchedulingQueryComponent from './auditSchedulingQuery.component';
import auditSchedulingQueryService from './auditSchedulingQuery.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let auditSchedulingQuery = angular.module('auditSchedulingQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','supplierfindform', infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.auditschedulingquery', {
                url: '/auditschedulingquery',
                template: '<auditschedulingquery></auditschedulingquery>',
            });
    })
.directive('auditschedulingquery', auditSchedulingQueryComponent)
.factory('auditSchedulingQueryService', auditSchedulingQueryService.factory);

export default auditSchedulingQuery;
