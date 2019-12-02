// LINT_TAG CA34AB24EB77961E378995A58C26A2B426C1186E921B8506938651E27219DD26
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
