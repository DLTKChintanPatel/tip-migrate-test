// LINT_TAG C5F71FB52B24C316E20EF76D7DDE7CF2D865252009B2C14E80817178315917F9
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