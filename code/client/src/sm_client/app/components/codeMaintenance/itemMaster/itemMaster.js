// LINT_TAG 5AF3C2D9D4371A78B28878A2712EF41A326F1D87A4AE4F346D6E7814D9A00445
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import itemMasterComponent from './itemMaster.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import partCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';

import 'angular-ui-sortable';

let itemMaster = angular.module('app.itemmaster', [
    'ui.router',
    'ui.bootstrap',
    'operationfindform', 'processcodefindform',
    'partnumberfindform', 'customerfindform',
    itemMasterQuery.name,
    itemMasterList.name,
    itemMasterPartNumber.name,
    itemMasterSnControl.name,
    itemMasterIntegration.name,
    itemMasterOpportunityCount.name,
    itemMasterAlternateParts.name,
    itemMasterControl.name,
    messageDialogBox.name,
    partCriticalityFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster', {
                "abstract": true,
                "url":      '/itemmaster',
                "template": '<itemmaster></itemmaster>'
            });
    })
    .directive('itemmaster', itemMasterComponent)
    .factory('itemmasterdomain', itemMasterDomain.factory)
    .factory('itemMasterService', itemMasterService.factory);
export default itemMaster;