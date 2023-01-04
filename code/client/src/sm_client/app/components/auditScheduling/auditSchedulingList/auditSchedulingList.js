'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import auditSchedulingListComponent from './auditSchedulingList.component';
import auditSchedulingListService from './auditSchedulingList.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
// import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
// import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
//,'reassigneefindform','supplierfindform'
let auditSchedulingList = angular.module('auditSchedulingList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditscheduling.auditschedulinglist', {
                url: '/auditschedulinglist',
                template: '<auditschedulinglist></auditschedulinglist>',
            });
    })
.directive('auditschedulinglist', auditSchedulingListComponent)
.factory('auditSchedulingListService', auditSchedulingListService.factory);

export default auditSchedulingList;
