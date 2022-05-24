// LINT_TAG 28BE01F5F975B13B12F7DFEBEF60D0A9AB3407164957F0867A28982DA823F750
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import loginIdQueryComponent from './loginIdQuery.component';
import loginIdQueryService from './loginIdQuery.svc';
import securityGroupFindForm from './../../../common/securityGroupFindForm/securityGroupFindForm';
import departmentFindForm from './../../../common/departmentFindForm/departmentFindForm';
import countryCodeFindForm from './../../../common/countryCodeFindForm/countryCodeFindForm';
import supplierFindForm from './../../../common/supplierFindForm/supplierFindForm';
import projectFindForm from './../../../common/projectFindForm/projectFindForm';
import customerFindForm from './../../../common/customerFindForm/customerFindForm';

let loginIdQuery = angular.module('loginIdQuery', [
	'ui.router','dx','ngSanitize',
    securityGroupFindForm.name,
    departmentFindForm.name,
    countryCodeFindForm.name,
    supplierFindForm.name,
    projectFindForm.name,
    customerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginidquery', {
                url: '/loginidquery',
                template: '<loginidquery></loginidquery>'
            });
    })
.directive('loginidquery', loginIdQueryComponent)
.factory('loginIdQueryService', loginIdQueryService.factory);

export default loginIdQuery;
