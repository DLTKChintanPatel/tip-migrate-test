// LINT_TAG 9982C039DEB5A859E3C52F96C364033072B983AF9C8AF4C068528159ADFEF012
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
