// LINT_TAG 4AA17BF5A8A9DA0B14DEDB3FA62019F379C83EC83E2981D80FD40B3B9903CB9A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import FactoryFindForm from '../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../common/projectFindForm/projectFindForm';
import LocationFindForm from '../common/locationFindForm/locationFindForm';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm';
import OperationFindForm from '../common/operationFindForm/operationFindForm';
import WorkCenterFindForm from '../common/workCenterFind/workCenterFind';
import ProgramFindForm from '../common/programFindForm/programFindForm';
import ProcessCodeFindForm from '../common/processCodeFindForm/processCodeFindForm';
import ContractFindForm from '../common/contractFindForm/contractFindForm';
import WarehouseFindForm from '../common/warehouseFindForm/warehouseFindForm';
import StepOrderFindForm from '../common/stepOrderFindForm/stepOrderFindForm';
import TwoPaneForm from '../common/twoPaneForm/twoPaneForm';
import SfeClock from '../common/sfeClock/sfeClock';
import messageDialogBox from '../messageDialogBox/messageDialogBox';

import ipInspectComponent from './ipInspect.component';

import ipTypeList from './ipTypeList/ipTypeList';
import ipInspectList from './ipInspectList/ipInspectList';
import ipInspectIdent from './ipInspectIdent/ipInspectIdent';
import ipInspectInspect from './ipInspectInspect/ipInspectInspect';
import ipInspectResult from './ipInspectResult/ipInspectResult';
import offlineIpInspect from './offlineIpInspect/offlineIpInspect';

import ipInspectDomain from './ipInspect.domain';
import ipInspectService from './ipInspect.svc';

import emailReport from '../common/emailReport/emailReport';

//'warehousefindform',
let ipInspectModule = angular.module( 'app.ipinspect', [
    'ui.router', 'ui.bootstrap', 'partnumberfindform', 'locationfindform', 'factoryfindform',
    'projectfindform', 'workorderfindform', 'operationfindform', WorkCenterFindForm.name,
    'programfindform', 'contractfindform', 'warehousefindform', 'twopaneform', 'sfeclock',
    'processcodefindform', 'steporderfindform',
    ipTypeList.name,
    ipInspectResult.name,
    ipInspectInspect.name,
    ipInspectIdent.name,
    ipInspectList.name,
    messageDialogBox.name,
    offlineIpInspect.name,
    emailReport.name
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
