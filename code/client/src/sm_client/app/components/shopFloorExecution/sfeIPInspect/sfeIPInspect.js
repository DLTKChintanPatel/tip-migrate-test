'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import TwoPaneForm from '../../common/twoPaneForm/twoPaneForm.controller';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm.controller';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm.controller';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm.controller';
import LocationFindForm from '../../common/locationFindForm/locationFindForm.controller';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm.controller';
import OperationFindForm from '../../common/operationFindForm/operationFindForm.controller';
import WorkCenterFindForm from '../../common/workCenterFindForm/workCenterFindForm.controller';
import ProgramFindForm from '../../common/programFindForm/programFindForm.controller';
import ContractFindForm from '../../common/contractFindForm/contractFindForm.controller';
//import WarehouseFindForm from '../../common/warehouseFindForm/warehouseFindForm.controller';

import sfeIpTypeList from './sfeIpTypeList/sfeIpTypeList';
import sfeIpInspectList from './sfeIpInspectList/sfeIpInspectList';
import sfeIpInspectIdent from './sfeIpInspectIdent/sfeIpInspectIdent';
import sfeIpInspectInspect from './sfeIpInspectInspect/sfeIpInspectInspect';
import sfeIpInspectResult from './sfeIpInspectResult/sfeIpInspectResult';

import ipInspectDomain from '../../ipInspect/ipInspect.domain';
import ipInspectService from '../../ipInspect/ipInspect.svc';

import template from './sfeIpInspect.html!text';
//import template from '../../ipInspect/ipInspect.html!text'
import controller from '../../ipInspect/ipInspectState.controller';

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
    'workorderfindform', 'operationfindform', 'workcenterfindform',
    'programfindform', 'contractfindform',
    // 'twopaneform',
    sfeIpTypeList.name,
    sfeIpInspectResult.name,
    sfeIpInspectInspect.name,
    sfeIpInspectIdent.name,
    sfeIpInspectList.name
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
