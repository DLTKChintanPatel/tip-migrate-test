// LINT_TAG 6E815D52BA100732E86CB603149DF8D2449F207248124EE70480E2B1AAF4ECE5
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqTypeRelApprovalGroupComponent from './apqTypeRelApprovalGroup.component';
import apqTypeRelApprovalGroupService from './apqTypeRelApprovalGroup.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let apqTypeRelApprovalGroup = angular.module('apqTypeRelApprovalGroup', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtyperelations.apqtyperelapprovalgroup', {
                "url":      '/apqtyperelapprovalgroup',
                "template": '<apqtyperelapprovalgroup></apqtyperelapprovalgroup>'
            });
    })
    .directive('apqtyperelapprovalgroup', apqTypeRelApprovalGroupComponent)
    .factory('apqTypeRelApprovalGroupService', apqTypeRelApprovalGroupService.factory);

export default apqTypeRelApprovalGroup;
