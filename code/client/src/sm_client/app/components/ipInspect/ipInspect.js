// LINT_TAG D12722B8B9986E3588FAB8E2B14C7AE32313152E789F300B2C51D80318F262E3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import FactoryFindForm from '../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../common/projectFindForm/projectFindForm';
import LocationFindForm from '../common/locationFindForm/locationFindForm';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm';
import OperationFindForm from '../common/operationFindForm/operationFindForm';
import WorkCenterFindForm from '../common/workCenterFindForm/workCenterFindForm';
import ProgramFindForm from '../common/programFindForm/programFindForm';
import ProcessCodeFindForm from '../common/processCodeFindForm/processCodeFindForm';
import ContractFindForm from '../common/contractFindForm/contractFindForm';
import WarehouseFindForm from '../common/warehouseFindForm/warehouseFindForm';
import TwoPaneForm from '../common/twoPaneForm/twoPaneForm';
import SfeClock from '../common/sfeClock/sfeClock';

import ipInspectComponent from './ipInspect.component';

import ipTypeList from './ipTypeList/ipTypeList';
import ipInspectList from './ipInspectList/ipInspectList';
import ipInspectIdent from './ipInspectIdent/ipInspectIdent';
import ipInspectInspect from './ipInspectInspect/ipInspectInspect';
import ipInspectResult from './ipInspectResult/ipInspectResult';

import ipInspectDomain from './ipInspect.domain';
import ipInspectService from './ipInspect.svc';

//'warehousefindform',
let ipInspectModule = angular.module( 'app.ipinspect', [
    'ui.router', 'ui.bootstrap', 'partnumberfindform', 'locationfindform', 'factoryfindform',
    'projectfindform', 'workorderfindform', 'operationfindform', 'workcenterfindform',
    'programfindform', 'contractfindform', 'warehousefindform', 'twopaneform', 'sfeclock',
    'processcodefindform',
    ipTypeList.name,
    ipInspectResult.name,
    ipInspectInspect.name,
    ipInspectIdent.name,
    ipInspectList.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.ipinspect', {
                "abstract": true,
                "url":      '/ipinspect',
                "template": '<ipinspect></ipinspect>'
            } );
    } )
    .directive( 'ipinspect', ipInspectComponent )
    .factory( 'ipinspectdomain', ipInspectDomain.factory )
    .factory( 'ipinspectservice', ipInspectService.factory );

export default ipInspectModule;
