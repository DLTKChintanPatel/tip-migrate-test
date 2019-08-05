// LINT_TAG F9CC2FC486AF0A9F7E170B3F18FE80DE77DB22669666D7825B5FC42F410CE7F8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterPartNumberComponent from './customerMasterPartNumber.component';
import customerMasterPartNumberService from './customerMasterPartNumber.svc';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import PartFamilyFindForm from '../../../common/partFamilyFindForm/partFamilyFindForm';

import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let customerMasterPartNumber = angular.module('customerMasterPartNumber', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    PartNumberFindForm.name, PartFamilyFindForm.name, messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermasterpartnumber', {
                "url":      '/customermasterpartnumber',
                "template": '<customermasterpartnumber></customermasterpartnumber>'
            });
    })
    .directive('customermasterpartnumber', customerMasterPartNumberComponent)
    .factory('customerMasterPartNumberService', customerMasterPartNumberService.factory);

export default customerMasterPartNumber;