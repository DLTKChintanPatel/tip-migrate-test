// LINT_TAG F2C9441DF2188D46D094535A3AE82155BB5B380B8305F6D97564CFB0F19095E3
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
import loginIdDetails from './loginIdDetails/loginIdDetails';
import currentBusinessUnit from './currentBusinessUnit/currentBusinessUnit';
import loginIdSupplierAccess from './loginIdSupplierAccess/loginIdSupplierAccess';
import securityGroupList from './securityGroupList/securityGroupList';
import exportLicenseList from './exportLicenseList/exportLicenseList';
import loginIdProjectAccess from './loginIdProjectAccess/loginIdProjectAccess';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import personnelIdFindForm from '../../common/personnelIdFindForm/personnelIdFindForm';
import loginIdProgramCodeAccess from './loginIdProgramCodeAccess/loginIdProgramCodeAccess';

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
    personnelIdFindForm.name,
    loginIdProgramCodeAccess.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid', {
                "abstract": true,
                "url":      '/loginid',
                "template": '<loginid></loginid>'
            });
    })
    .directive('loginid', loginIdComponent)
    .factory('loginIdDomain', loginIdDomain.factory)
    .factory('loginIdService', loginIdService.factory);
export default loginId;
