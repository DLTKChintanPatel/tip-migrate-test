// LINT_TAG EEAAE828C341193950700EF31FD31D3FAF61B4C5736EC85A0347FAD5893157BE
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
            .state('app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderworkorderapproval', {
                "url":      '/workorderstepworkorderapproval',
                "template": '<workorderstepworkorderapproval></workorderstepworkorderapproval>'
            });
    })
    .directive('workorderstepworkorderapproval', workOrderApprovalComponent);

export default workOrderApproval;
