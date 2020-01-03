// LINT_TAG 2AFC98B16D32C4447C6C1AC2387AA4FDDCD6D6BC20D6D3468CA5C2264EC0EBBB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';

import workOrderApprovalComponent from '../../workOrderApproval/workOrderApproval.component';
import genericApprovals from '../../../common/genericApproval/genericApproval';

let workOrderApproval = angular.module('workorderstepworkorderapproval', [
    'ui.router', 'dx', 'ngSanitize', genericApprovals.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation.workorderworkorderapproval', {
                "url":      '/workorderstepworkorderapproval',
                "template": '<workorderstepworkorderapproval></workorderstepworkorderapproval>'
            });
    })
    .directive('workorderstepworkorderapproval', workOrderApprovalComponent);

export default workOrderApproval;
