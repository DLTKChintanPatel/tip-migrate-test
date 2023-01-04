// LINT_TAG 626419A7484C6A678883724C2425589723A38A8C22C249B8A9A6309AAA4DC099
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelProductGroupComponent from './chTypeRelProductGroup.component';
import chTypeRelProductGroupService from './chTypeRelProductGroup.svc';
import productGroupFindFormModule from '../../../../../../common/productGroupFindForm/productGroupFindForm';

let chTypeRelProductGroup = angular.module('chTypeRelProductGroup', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        productGroupFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelproductgroup', {
                url: '/chtyperelproductgroup',
                template: '<chtyperelproductgroup></chtyperelproductgroup>'
            });
    })
    .directive('chtyperelproductgroup', chTypeRelProductGroupComponent)
    .factory('chTypeRelProductGroupService', chTypeRelProductGroupService.factory);

export default chTypeRelProductGroup;
