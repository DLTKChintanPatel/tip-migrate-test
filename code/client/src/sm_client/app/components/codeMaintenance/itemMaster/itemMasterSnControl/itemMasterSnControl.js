// LINT_TAG E89AC3520D9A2298359507CF2B30FAD06B670748AC66D39030D8F97D5BCBE1CA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import itemMasterSnControlComponent from './itemMasterSnControl.component';
import itemMasterSnControlService from './itemMasterSnControl.svc';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let itemMasterSnControl = angular.module('itemMasterSnControl', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    'partnumberfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmastersncontrol', {
                url: '/itemmastersncontrol',
                template: '<itemmastersncontrol></itemmastersncontrol>',
            });
    })
.directive('itemmastersncontrol', itemMasterSnControlComponent)
.factory('itemMasterSnControlService', itemMasterSnControlService.factory);

export default itemMasterSnControl;