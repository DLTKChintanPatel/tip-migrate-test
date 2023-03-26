// LINT_TAG 2267341E932A175221F28C35A14BD3FBD1352E70082A10C438C8EF8B58F40CE2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import TwoPaneForm from '../../common/twoPaneForm/twoPaneForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import OperationFindForm from '../../common/operationFindForm/operationFindForm';
import WorkCenterFindForm from '../../common/workCenterFind/workCenterFind';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import ContractFindForm from '../../common/contractFindForm/contractFindForm';
import WarehouseFindForm from '../../common/warehouseFindForm/warehouseFindForm';
import StepOrderFindForm from '../../common/stepOrderFindForm/stepOrderFindForm';
import SfeClock from '../../common/sfeClock/sfeClock';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import sfeIpTypeList from './sfeIpTypeList/sfeIpTypeList';
import sfeIpInspectList from './sfeIpInspectList/sfeIpInspectList';
import sfeIpInspectIdent from './sfeIpInspectIdent/sfeIpInspectIdent';
import sfeIpInspectInspect from './sfeIpInspectInspect/sfeIpInspectInspect';
import sfeIpInspectResult from './sfeIpInspectResult/sfeIpInspectResult';

import ipInspectDomain from '../../ipInspect/ipInspect.domain.js';
import ipInspectService from '../../ipInspect/ipInspect.svc';

import emailReport from '../../common/emailReport/emailReport';

import template from './sfeIpInspect.html-modified.js';
//import template from '../../ipInspect/ipInspect.html-modified.js'
import controller from '../../ipInspect/ipInspectState.controller';
import ncWorkflowHoldStatusPromptModule from '../../common/ncWorkflowHoldStatusPrompt/ncWorkflowHoldStatusPrompt';

let ipInspectComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

// 'warehousefindform',
let sfeIpInspect = angular.module( 'sfeipinspect', [
    'ui.router',
    'ui.bootstrap',
    'partnumberfindform', 'locationfindform', 'factoryfindform', 'projectfindform',
    'workorderfindform', 'operationfindform', WorkCenterFindForm.name,
    'programfindform', 'contractfindform', WarehouseFindForm.name, 'twopaneform', 'processcodefindform',
    'sfeclock',
    sfeIpTypeList.name,
    sfeIpInspectResult.name,
    sfeIpInspectInspect.name,
    sfeIpInspectIdent.name,
    sfeIpInspectList.name,
    messageDialogBox.name,
    emailReport.name,
    ncWorkflowHoldStatusPromptModule.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect', {
                "abstract": true,
                "url":      '/sfeipinspect',
                "template": '<sfeipinspect></sfeipinspect>'
            } );
    } )
    .directive( 'sfeipinspect', ipInspectComponent )
    .factory( 'ipinspectdomain', ipInspectDomain.factory )
    .factory( 'ipinspectservice', ipInspectService.factory );

export default sfeIpInspect;
