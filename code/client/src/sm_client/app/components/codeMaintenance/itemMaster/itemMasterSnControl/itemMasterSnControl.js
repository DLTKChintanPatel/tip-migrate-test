// LINT_TAG 96F71E1E89A9A363099AE185FDD2F94C7C5F52442E5F08740E986C6B44982C05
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