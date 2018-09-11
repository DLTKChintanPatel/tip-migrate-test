'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import itemMasterComponent from './itemMaster.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import itemMasterService from './itemMaster.svc';
import itemMasterQuery from './itemMasterQuery/itemMasterQuery';
import itemMasterDomain from './itemMaster.domain';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';

import 'angular-ui-sortable';

let itemMaster = angular.module('app.itemmaster', [
    'ui.router',
    'ui.bootstrap',
    'operationfindform','processcodefindform',
    'partnumberfindform','customerfindform',
    itemMasterQuery.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster', {
                abstract: true,
                url: '/itemmaster',
                template: '<itemmaster></itemmaster>'
            });
    })
.directive('itemmaster', itemMasterComponent)
.factory('itemmasterdomain', itemMasterDomain.factory)
.factory('itemMasterService', itemMasterService.factory);
export default itemMaster;