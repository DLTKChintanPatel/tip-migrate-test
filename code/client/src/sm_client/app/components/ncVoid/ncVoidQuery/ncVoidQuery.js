'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
// import * as dx from 'DevExpress';
// import Grid from '../../grid/grid';
import ncVoidQueryComponent from './ncVoidQuery.component';
import ncVoidQueryService from './ncVoidQuery.svc';
import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ReceiverFindForm from '../../common/receiverFindForm/receiverFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';

let ncVoidQuery = angular.module('ncVoidQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    'loginidfindform', 'workorderfindform', 'partnumberfindform', 'receiverfindform',
    'supplierfindform', 'commodityfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncvoid.ncvoidquery', {
                url: '/ncvoidquery',
                template: '<ncvoidquery></ncvoidquery>'
            });
    })
.directive('ncvoidquery', ncVoidQueryComponent)
.factory('ncVoidQueryService', ncVoidQueryService.factory);

export default ncVoidQuery;