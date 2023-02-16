// LINT_TAG BBCAF6D8A15E148FABADE0045E78FB5A75956D58E5E644179B880F8AE3DDEA4D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';

import workOrderApprovalComponent from './workOrderApproval.component';
// import genericApprovals from './../../common/genericApproval/genericApproval';

let workOrderApproval = angular.module('workinstructionworkorderapproval', [
    'ui.router', 'dx', 'ngSanitize',
    //  genericApprovals.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workorderapproval', {
                "url":      '/workorderapproval',
                "template": '<workorderapproval></workorderapproval>'
            });
    })
    .directive('workorderapproval', workOrderApprovalComponent);

export default workOrderApproval;
