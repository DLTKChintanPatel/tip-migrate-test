// LINT_TAG B3676F72B8ED2F277C850C6D8FAF33474A3C182DA246D3E043BE1078A70EAE6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import loginIdComponent from './loginId.component';
import 'angular-sanitize';
import loginIdService from './loginId.svc';
import loginIdQuery from './loginIdQuery/loginIdQuery';
import loginIdList from './loginIdList/loginIdList';
import loginIdDomain from './loginId.domain';
import loginIdDetails from './loginIdDetails/loginIdDetails'
import currentBusinessUnit from './currentBusinessUnit/currentBusinessUnit'
import loginIdSupplierAccess from './loginIdSupplierAccess/loginIdSupplierAccess';
import securityGroupList from './securityGroupList/securityGroupList';
import exportLicenseList from './exportLicenseList/exportLicenseList';
import loginIdProjectAccess from './loginIdProjectAccess/loginIdProjectAccess';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import personnelIdFindForm from '../../common/personnelIdFindForm/personnelIdFindForm';


import 'angular-ui-sortable';

let loginId = angular.module('app.accessControl.loginId', [
    'ui.router',
    'ui.bootstrap',
    loginIdQuery.name,
    loginIdList.name,
    loginIdDetails.name,
    currentBusinessUnit.name,
    loginIdSupplierAccess.name,
    securityGroupList.name,
    exportLicenseList.name,
    loginIdProjectAccess.name,
    messageDialogBox.name,
    personnelIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid', {
                abstract: true,
                url: '/loginid',
                template: '<loginid></loginid>'
            });
    })
.directive('loginid', loginIdComponent)
.factory('loginIdDomain', loginIdDomain.factory)
.factory('loginIdService', loginIdService.factory);
export default loginId;
