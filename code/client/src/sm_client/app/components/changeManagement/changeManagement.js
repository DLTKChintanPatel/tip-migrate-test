// LINT_TAG 29A2C46706D92A0BAE43DB891AFC71C54AD4053C8BC355F800387A06999EF4A5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import tipAdminUIDrawer from '../common/adminUiDrawer/adminUIDrawer';
import tipqaUi from '../common/tipqaui/tipqaUi';
import changeManagementComponent from './changeManagement.component';
import changeManagementDoamin from './changeManagement.domain';
import changeManagementService from './changeManagement.svc';
import changeManagementIdentification from './cmIdentification/cmIdentification';
import cmList from './cmList/cmList';

let changeManagement = angular.module('app.changemanagement', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    tipAdminUIDrawer.name,
    tipqaUi.name,
    changeManagementIdentification.name,
    cmList.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.changemanagement', {
                "abstract": true,
                "url":      '/changemanagement',
                "template": '<changemanagement></changemanagement>'
            });
    })
    .directive('changemanagement', changeManagementComponent)
    .factory('changeManagementDomain', changeManagementDoamin.factory)
    .factory('changeManagementService', changeManagementService.factory);
export default changeManagement;
