// LINT_TAG 45A225A47CC213D1791AEB71BCF65766A9C8D4F6F7C486075A3A15198F8D452C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import itemMasterComponent from './itemMaster.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import itemMasterService from './itemMaster.svc';
import itemMasterQuery from './itemMasterQuery/itemMasterQuery';
import itemMasterList from './itemMasterList/itemMasterList';
import itemMasterPartNumber from './itemMasterPartNumber/itemMasterPartNumber';
import itemMasterSnControl from './itemMasterSnControl/itemMasterSnControl';
import itemMasterIntegration from './itemMasterIntegration/itemMasterIntegration';
import itemMasterOpportunityCount from './itemMasterOpportunityCount/itemMasterOpportunityCount';
import itemMasterAlternateParts from './itemMasterAlternateParts/itemMasterAlternateParts';
import itemMasterRelatedSegments from './itemMasterRelatedSegments/itemMasterRelatedSegments';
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
    itemMasterRelatedSegments.name,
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
