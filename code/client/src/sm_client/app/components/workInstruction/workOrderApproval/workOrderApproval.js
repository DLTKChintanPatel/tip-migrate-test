// LINT_TAG 286FD19D6C5D4A609948A632815A78C0C4A1DC1013304DB24C2F08A75AD4374E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';

import workOrderApprovalComponent from './workOrderApproval.component';
import genericApprovals from './../../common/genericApproval/genericApproval';

let workOrderApproval = angular.module('workinstructionworkorderapproval', [
    'ui.router', 'dx', 'ngSanitize', genericApprovals.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workorderapproval', {
                url: '/workorderapproval',
                template: '<workorderapproval></workorderapproval>'
            });
    })
    .directive('workorderapproval', workOrderApprovalComponent);

export default workOrderApproval;
