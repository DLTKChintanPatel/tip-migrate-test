// LINT_TAG 6D15D4AB6F78237A8FDD416E0FD542057872BFFF7CD4909AF28147D20FB3628C
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeRelApprovalGroupComponent from './fmeTypeRelApprovalGroup.component';
import fmeTypeRelApprovalGroupService from './fmeTypeRelApprovalGroup.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let fmeTypeRelApprovalGroup = angular.module('fmeTypeRelApprovalGroup', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetyperelations.fmetyperelapprovalgroup', {
                "url":      '/fmetyperelapprovalgroup',
                "template": '<fmetyperelapprovalgroup></fmetyperelapprovalgroup>'
            });
    })
    .directive('fmetyperelapprovalgroup', fmeTypeRelApprovalGroupComponent)
    .factory('fmeTypeRelApprovalGroupService', fmeTypeRelApprovalGroupService.factory);

export default fmeTypeRelApprovalGroup;
