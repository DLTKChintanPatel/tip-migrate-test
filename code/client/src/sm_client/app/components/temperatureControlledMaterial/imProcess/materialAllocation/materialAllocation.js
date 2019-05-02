// LINT_TAG E8CC09CBD8BCA9BCF804254B4327F6EB855DB4B5C9081E44C8A46B6A54A1E8A6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import materialAllocationComponent from './materialAllocation.component';
import MaterialAllocationService from './materialAllocation.svc';
import MaterialAllocationDomain from './materialAllocation.domain';
import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';
import workOrderFindFormModule from '../../../common/workOrderFindForm/workOrderFindForm';

let materialAllocation = angular.module('materialAllocation', [
    'ui.router','dx','ngSanitize',
    messageDialogboxService.name,
    workOrderFindFormModule.name
])
.config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.materialallocation', {
            'url': '/materialallocation',
            'template': '<materialallocation></materialallocation>'
        });
})
.directive('materialallocation', materialAllocationComponent)
.factory('materialAllocationService', MaterialAllocationService.factory)
.factory('materialAllocationDomain', MaterialAllocationDomain.factory);
export default materialAllocation;