// LINT_TAG 6E815D52BA100732E86CB603149DF8D2449F207248124EE70480E2B1AAF4ECE5
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import cmTypeRelApprovalGroupComponent from './cmTypeRelApprovalGroup.component';
import cmTypeRelApprovalGroupService from './cmTypeRelApprovalGroup.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let cmTypeRelApprovalGroup = angular.module('cmTypeRelApprovalGroup', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cmtype.cmtyperelations.cmtyperelapprovalgroup', {
                "url":      '/cmtyperelapprovalgroup',
                "template": '<cmtyperelapprovalgroup></cmtyperelapprovalgroup>'
            });
    })
    .directive('cmtyperelapprovalgroup', cmTypeRelApprovalGroupComponent)
    .factory('cmTypeRelApprovalGroupService', cmTypeRelApprovalGroupService.factory);

export default cmTypeRelApprovalGroup;
