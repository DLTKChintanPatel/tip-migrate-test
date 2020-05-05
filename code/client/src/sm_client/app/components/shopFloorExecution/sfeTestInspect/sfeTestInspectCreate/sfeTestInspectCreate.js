// LINT_TAG E25BA5F74B03181EE7BA6CD9F3884F3AF111260B9737E5C28D4A4A6A09899255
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
                "url":      '/sfetestinspectcreate',
                "params":   { "ncsn": null },
                "template": '<sfetestinspectcreate></sfetestinspectcreate>'
            });
    })
    .directive('sfetestinspectcreate', sfeTestInspectCreateComponent)
    .factory('sfeTestInspectCreateService', sfeTestInspectCreateService.factory);

export default sfeTestInspectCreateModule;
