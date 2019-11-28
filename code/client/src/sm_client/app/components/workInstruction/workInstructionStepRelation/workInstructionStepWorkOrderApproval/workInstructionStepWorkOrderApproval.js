// LINT_TAG AAB1B57DE018CA454364941FF1083DB7A2C15A81182630A9ADD4DBF29E8B7BD4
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
