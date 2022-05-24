// LINT_TAG 7555097638C4F01F00ABCE41ADB2C1FD5F36EEB24867A2CFAB82214BCF0753FC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riSkipLotGeneralFormViewComponent from './riSkipLotGeneralFormView.component';
import riSkipLotGeneralFormViewService from './riSkipLotGeneralFormView.svc';
import PartGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';

let riSkipLotGeneralFormView = angular.module('riSkipLotGeneralFormView', [
	'ui.router','dx','ngSanitize','app.common',PartGroupFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskiplotgeneral.riskiplotgeneralformview', {
                url: '/riskiplotgeneralformview',
                template: '<riskiplotgeneralformview></riskiplotgeneralformview>'
            });
    })
.directive('riskiplotgeneralformview', riSkipLotGeneralFormViewComponent)
.factory('riSkipLotGeneralFormViewService', riSkipLotGeneralFormViewService.factory);

export default riSkipLotGeneralFormView;
