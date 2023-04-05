// LINT_TAG 136E52D221F1688162111DAD8C33E6CFD840A8D8186CA21224196AF2C8A8143C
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
import ncWorkflowHoldStatusPromptModule from '../../../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt';

let testInspectCreateModule = angular.module('testinspectcreate', [
    'attachmentBar',
    'ui.router',
    infoDrilldownForm.name,
    'sfeclock',
    assetNumberFindForm.name,
    messageDialogBox.name,
    ncWorkflowHoldStatusPromptModule.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.testinspect.testinspectcreate', {
                'url':      '/testinspectcreate',
                'template': '<testinspectcreate></testinspectcreate>',
                'params':   {
                    'ncsn':     null,
                    'ncNumber': null,
                    'ncStatus': null
                },
            });
    })
    .directive('testinspectcreate', TestInspectCreateComponent)
    .factory('testInspectCreateService', TestInspectCreateService.factory);

export default testInspectCreateModule;
