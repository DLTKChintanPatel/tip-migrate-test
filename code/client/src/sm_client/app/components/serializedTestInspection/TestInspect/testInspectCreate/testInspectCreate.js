// LINT_TAG 18E001C4B8FD4D6621C7BFCC3A0E19A2D62E6B6C3CABF204FA1EF71DBCC85050
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
// import sfeTestInspectCreateComponent from '../../../shopFloorExecution/sfeTestInspect/sfeTestInspectCreate/sfeTestInspectCreate.component'
// import sfeTestInspectCreateService from '../../../shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.svc'
import messageDialogBox from "../../../messageDialogBox/messageDialogBox";
import assetNumberFindForm  from '../../../common/assetNumberFindForm/assetNumberFindForm';
import TestInspectCreateComponent from './testinspectcreate.component';
import TestInspectCreateService from './testInspectCreate.svc';

let testInspectCreateModule = angular.module('testinspectcreate', [
    'attachmentBar',
    'ui.router',
    'infodrilldownform',
    'sfeclock',
    assetNumberFindForm.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.testinspect.testinspectcreate', {
                'url':      '/testinspectcreate',
                'template': '<testinspectcreate></testinspectcreate>',
            });
    })
    .directive('testinspectcreate', TestInspectCreateComponent)
    .factory('testInspectCreateService', TestInspectCreateService.factory);

export default testInspectCreateModule;
