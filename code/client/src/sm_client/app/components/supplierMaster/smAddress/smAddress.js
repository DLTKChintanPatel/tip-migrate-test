// LINT_TAG 35A26B3ECD735CFFE9724B6ACF2A2CD36D2ECBC492588ADEF27DFA543603C2AF
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smAddressComponent from './smAddress.component';
import smAddressService from './smAddress.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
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