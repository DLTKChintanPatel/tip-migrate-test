// LINT_TAG 49EEFF8222C8FBF1BCF3D678BC3C9ED5591AC86763AFFBC2BA8E11C9148E7AC6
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
import cmActionHistory from './cmActionHistory/cmActionHistory';
import cmProcessing from './cmProcessing/cmProcessing';
import dmNumberFindForm  from '../common/dmNumberFindForm/dmNumberFindForm';
import nonconformanceFindFormModule  from '../common/nonconformanceFindForm/nonconformanceFindForm';
import correctiveActionFindForm from '../common/correctiveActionFindForm/correctiveActionFindForm';
import complaintFindForm from '../common/complaintFindForm/complaintFindForm';
import changeManagementFindForm from '../common/changeManagementFindForm/changeManagementFindForm';
import reassigneeFindForm from  '../common/reassigneeFindForm/reassigneeFindForm';

let changeManagement = angular.module('app.changemanagement', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    tipAdminUIDrawer.name,
    tipqaUi.name,
    dmNumberFindForm.name,
    nonconformanceFindFormModule.name,
    correctiveActionFindForm.name,
    complaintFindForm.name,
    changeManagementFindForm.name,
    reassigneeFindForm.name,
    changeManagementIdentification.name,
    cmList.name,
    cmActionHistory.name,
    cmProcessing.name,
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
