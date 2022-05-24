// LINT_TAG 55E033CFD7BE14813EA83F0600B09B34BCC1FEBF58CB951EAFF203DE93273055
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelProductSubGroupComponent from './chTypeRelProductSubGroup.component';
import chTypeRelProductSubGroupService from './chTypeRelProductSubGroup.svc';
import productSubGroupFindFormModule from '../../../../../../common/productSubGroupFindForm/productSubGroupFindForm';

let chTypeRelProductSubGroup = angular.module('chTypeRelProductSubGroup', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        productSubGroupFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelproductsubgroup', {
                url: '/chtyperelproductsubgroup',
                template: '<chtyperelproductsubgroup></chtyperelproductsubgroup>'
            });
    })
    .directive('chtyperelproductsubgroup', chTypeRelProductSubGroupComponent)
    .factory('chTypeRelProductSubGroupService', chTypeRelProductSubGroupService.factory);

export default chTypeRelProductSubGroup;
