// LINT_TAG E78841FE57A61E39CAEE878F476AD13F1C24FF0299211F01E6E3B7765FF3859B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import sfeTestInspectCreateComponent from './sfetestinspectcreate.component';
import sfeTestInspectCreateService from './sfetestinspectcreate.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import SfeClock from '../../../common/sfeClock/sfeClock';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

import attachmentBarModule from '../../../attachmentBar/attachmentBar';
import messageDialogBox from "../../../messageDialogBox/messageDialogBox";
import ncWorkflowHoldStatusPromptModule from '../../../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt';

let sfeTestInspectCreateModule = angular.module('sfetestinspectcreate', [
    'attachmentBar',
    'ui.router',
    'infodrilldownform',
    'sfeclock',
    messageDialogBox.name,
    ncWorkflowHoldStatusPromptModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate', {
                "url":    '/sfetestinspectcreate',
                'params': {
                    'ncsn':     null,
                    'ncNumber': null,
                    'ncStatus': null
                },
                "template": '<sfetestinspectcreate></sfetestinspectcreate>'
            });
    })
    .directive('sfetestinspectcreate', sfeTestInspectCreateComponent)
    .factory('sfeTestInspectCreateService', sfeTestInspectCreateService.factory);

export default sfeTestInspectCreateModule;
