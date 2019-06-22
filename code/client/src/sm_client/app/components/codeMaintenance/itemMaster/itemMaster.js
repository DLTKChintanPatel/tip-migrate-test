// LINT_TAG EE728F32CACFFA13F8CF34976E5B47D4257BD9EAEC0C9B83A0805C91DB680C1A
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
import itemMasterSnControl from './itemMasterSnControl/itemMasterSnControl';
import itemMasterIntegration from './itemMasterIntegration/itemMasterIntegration';
import itemMasterOpportunityCount from './itemMasterOpportunityCount/itemMasterOpportunityCount';
import itemMasterAlternateParts from './itemMasterAlternateParts/itemMasterAlternateParts';
import itemMasterControl from './itemMasterControl/itemMasterControl';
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
    itemMasterPartNumber.name,
    itemMasterSnControl.name,
    itemMasterIntegration.name,
    itemMasterOpportunityCount.name,
    itemMasterAlternateParts.name,
    itemMasterControl.name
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