// LINT_TAG E2690B6F613899746FC4543546118DB3A0959733CCC9FB771B9921FF21F9CAE0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm.controller';
import FactoryFindForm from '../common/factoryFindForm/factoryFindForm.controller';
import ProjectFindForm from '../common/projectFindForm/projectFindForm.controller';
import LocationFindForm from '../common/locationFindForm/locationFindForm.controller';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm.controller';
import OperationFindForm from '../common/operationFindForm/operationFindForm.controller';
import WorkCenterFindForm from '../common/workCenterFindForm/workCenterFindForm.controller';
import ProgramFindForm from '../common/programFindForm/programFindForm.controller';
import ContractFindForm from '../common/contractFindForm/contractFindForm.controller';
//import WarehouseFindForm from '../common/warehouseFindForm/warehouseFindForm.controller';
import TwoPaneForm from '../common/twoPaneForm/twoPaneForm.controller';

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
    'programfindform', 'contractfindform', 
    //'twopaneform',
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
