// LINT_TAG E257CE83D1C961A2D07BDA57A77B6E728BCCD0A9157C38CF1F57FF7333241B6A
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smAddressComponent from './smAddress.component';
import smAddressService from './smAddress.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import MessageDialogBox from '../../messageDialogBox/messageDialogBox';

let smAddress = angular.module('smAddress', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', MessageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smaddress', {
                "url":      '/smaddress',
                "template": '<smaddress></smaddress>',
                "params":   {
                    "smType": null   //Used on create of new CA
                },
            });
    })
    .directive('smaddress', smAddressComponent)
    .factory('smAddressService', smAddressService.factory);

export default smAddress;