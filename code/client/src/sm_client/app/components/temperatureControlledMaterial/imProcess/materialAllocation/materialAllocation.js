// LINT_TAG B7F252E4094EAAF5DE7A8F8D726BBBEEB6E17405FEBD80E93ADEC22310BFEA0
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

let materialAllocation = angular.module('materialAllocation', [
    'ui.router', 'dx', 'ngSanitize',
    messageDialogboxService.name,
    workOrderFindFormModule.name,
    inventoryItemNumberFindForm.name,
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