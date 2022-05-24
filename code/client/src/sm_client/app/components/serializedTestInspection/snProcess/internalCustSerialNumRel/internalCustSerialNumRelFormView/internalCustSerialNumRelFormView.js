// LINT_TAG 10122AAB19ADF4BB1827602D77F7032B1055277EA4B9DA719A4BA1D900184A08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import internalCustSerialNumRelFormViewComponent from './internalCustSerialNumRelFormView.component';
import internalCustSerialNumRelFormViewService from './internalCustSerialNumRelFormView.svc';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../../../common/contractFindForm/contractFindForm';
import customerFindForm from '../../../../common/customerFindForm/customerFindForm';


let internalCustSerialNumRelFormView = angular.module('internalCustSerialNumRelFormView', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
    'locationfindform','projectfindform','contractfindform','customerfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.internalcustserialnumrel.internalcustserialnumrelformview', {
                url: '/internalcustserialnumrelformview',
                template: '<internalcustserialnumrelformview></internalcustserialnumrelformview>'
            });
    })
.directive('internalcustserialnumrelformview', internalCustSerialNumRelFormViewComponent)
.factory('internalCustSerialNumRelFormViewService', internalCustSerialNumRelFormViewService.factory);

export default internalCustSerialNumRelFormView;