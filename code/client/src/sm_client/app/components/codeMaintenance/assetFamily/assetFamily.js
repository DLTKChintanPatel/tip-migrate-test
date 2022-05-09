// LINT_TAG E1C4EB8B0816CDE155BED3361A74E7BB55B80EC2EC1C182A32330A3FA1C93FA6
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetFamilyComponent from './assetFamily.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import assetFamilyQuery from './assetFamilyQuery/assetFamilyQuery';
import assetFamilyList from './assetFamilyList/assetFamilyList';
import assetFamilyFormView from './assetFamilyFormView/assetFamilyFormView';
import assetFamilyService from './assetFamily.svc';
import assetFamilyDomain from './assetFamily.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let assetFamily = angular.module('assetFamily', [
    'ui.router',
    'ui.bootstrap',
    assetFamilyQuery.name,
    assetFamilyList.name,
    assetFamilyFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.codemaintenance.assetfamily', {
            "abstract": true,
            "url":      '/assetfamily',
            "template": '<assetfamily></assetfamily>'
        });
    })
    .directive('assetfamily', assetFamilyComponent)
    .factory('assetFamilyDomain', assetFamilyDomain.factory)
    .factory('assetFamilyService', assetFamilyService.factory);
export default assetFamily;