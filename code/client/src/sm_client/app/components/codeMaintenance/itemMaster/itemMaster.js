// LINT_TAG C8E89C3C6C1C04C5CA4FAB5D5400D0714C66291D4B4932AD87709FF5A2B55CC6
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
import itemMasterList from './itemMasterList/itemMasterList';
import itemMasterPartNumber from './itemMasterPartNumber/itemMasterPartNumber';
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
    itemMasterList.name,
    itemMasterPartNumber.name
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