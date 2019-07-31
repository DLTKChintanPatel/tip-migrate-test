// LINT_TAG E3E07C885921E1B668E100AA0C191CD5F651D7191BCCA8516B0E75FDA5601A98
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