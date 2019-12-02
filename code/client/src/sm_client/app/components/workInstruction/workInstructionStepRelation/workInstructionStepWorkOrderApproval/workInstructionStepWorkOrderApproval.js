// LINT_TAG 78A8C2E4E08517F69D391DF06C3A8BA1D8DAC843179917D4AC54EE4F129AE985
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';

import workOrderApprovalComponent from '../../workOrderApproval/workOrderApproval.component';
import genericApprovals from '../../../common/genericApproval/genericApproval';

let workOrderApproval = angular.module('workinstructionstepworkorderapproval', [
    'ui.router', 'dx', 'ngSanitize', genericApprovals.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionsteprelation.workinstructionworkorderapproval', {
                "url":      '/workinstructionstepworkorderapproval',
                "template": '<workinstructionstepworkorderapproval></workinstructionstepworkorderapproval>'
            });
    })
    .directive('workinstructionstepworkorderapproval', workOrderApprovalComponent);

export default workOrderApproval;
