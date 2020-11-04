// LINT_TAG 14B23F7A2B16DB4F1F07CFF50B8312109D0DF62A066F80DCCC006731AE08E7EE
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
import * as dx from 'DevExpress/dist/js/dx.all';

import attachmentBarModule from '../../../attachmentBar/attachmentBar';
import messageDialogBox from "../../../messageDialogBox/messageDialogBox";

let sfeTestInspectCreateModule = angular.module('sfetestinspectcreate', [
    'attachmentBar',
    'ui.router',
    'infodrilldownform',
    'sfeclock',
    messageDialogBox.name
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
