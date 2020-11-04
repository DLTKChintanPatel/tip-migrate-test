// LINT_TAG B689198D827A9DFEA7D084A53326CDEB43E0E66E5CBD80428A7FCC41ECFB2A6E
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
