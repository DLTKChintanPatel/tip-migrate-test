// LINT_TAG 23AC70290A5E7065E4D11F3979C39068DB7DCEF16D71A8B51460A06FAD2ACE7F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import materialAllocationComponent from './materialAllocation.component';
import MaterialAllocationService from './materialAllocation.svc';
import MaterialAllocationDomain from './materialAllocation.domain';
import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';
import workOrderFindFormModule from '../../../common/workOrderFindForm/workOrderFindForm';
import inventoryItemNumberFindForm from '../../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm';
import materialExpirationWarningMessagesModule from './../../../common/materialExpirationWarningMessages/materialExpirationWarningMessages';

let materialAllocation = angular.module('materialAllocation', [
    'ui.router', 'dx', 'ngSanitize',
    messageDialogboxService.name,
    workOrderFindFormModule.name,
    inventoryItemNumberFindForm.name,
    materialExpirationWarningMessagesModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.materialallocation', {
                'url':      '/materialallocation',
                'template': '<materialallocation></materialallocation>'
            });
    })
    .directive('materialallocation', materialAllocationComponent)
    .factory('materialAllocationService', MaterialAllocationService.factory)
    .factory('materialAllocationDomain', MaterialAllocationDomain.factory);
export default materialAllocation;