'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smPartStatusComponent from './smPartStatus.component';
import smPartStatusService from './smPartStatus.svc';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let smPartStatus = angular.module('smPartStatus', [
	'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smpartstatus', {
                url: '/smpartstatus',
                template: '<smpartstatus></smpartstatus>'
            });
    })
.directive('smpartstatus', smPartStatusComponent)
.factory('smPartStatusService', smPartStatusService.factory);

export default smPartStatus;