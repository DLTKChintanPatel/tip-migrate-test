// LINT_TAG 2F266AF6EA1A2DA53996FD9753670EA6CCDB26CB144BFD4499BF269C214D7B51
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import itemMasterControlComponent from './itemMasterControl.component';
import itemMasterControlService from './itemMasterControl.svc';


let itemMasterControl = angular.module('itemMasterControl', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmastercontrol', {
                url: '/itemmastercontrol',
                template: '<itemmastercontrol></itemmastercontrol>',
            });
    })
.directive('itemmastercontrol', itemMasterControlComponent)
.factory('itemMasterControlService', itemMasterControlService.factory);

export default itemMasterControl;