// LINT_TAG 92847DDA566958ED5ECD1764CCFEB3A794CACB4D67796375669674849EE5390C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import OperationFindForm from '../../common/operationFindForm/operationFindForm';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import StandardTextFindFormModule from '../../common/standardTextFindForm/standardTextFindForm';

import faiInspectComponent from './faiInspect.component';
import faiInspectService from './faiInspect.svc';

let faiInspect = angular.module( 'faiinspect', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform',
    'partnumberfindform', 'factoryfindform', 'workorderfindform', 'operationfindform',
    'zoommemoform', StandardTextFindFormModule.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fai.faiinspect', {
                "url":      '/faiinspect',
                "template": '<faiinspect></faiinspect>'
            } );
    } )
    .directive( 'faiinspect', faiInspectComponent )
    .factory( 'faiInspectService', faiInspectService.factory );

export default faiInspect;