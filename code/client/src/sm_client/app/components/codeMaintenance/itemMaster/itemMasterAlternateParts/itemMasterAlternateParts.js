// LINT_TAG 7F75BC1D4082E353D00D6DBA85A99F4EFE06EBBB038AAE3D2AA3BCB23D4B74E3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import itemMasterAlternatePartsComponent from './itemMasterAlternateParts.component';
import itemMasterAlternatePartsService from './itemMasterAlternateParts.svc';


let itemMasterAlternateParts = angular.module('itemMasterAlternateParts', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasteralternateparts', {
                url: '/itemmasteralternateparts',
                template: '<itemmasteralternateparts></itemmasteralternateparts>',
            });
    })
.directive('itemmasteralternateparts', itemMasterAlternatePartsComponent)
.factory('itemMasterAlternatePartsService', itemMasterAlternatePartsService.factory);

export default itemMasterAlternateParts;