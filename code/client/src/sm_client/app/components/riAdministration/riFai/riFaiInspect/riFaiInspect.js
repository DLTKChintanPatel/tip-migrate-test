// LINT_TAG 948DC0BF2811DACA8E33E798F4CC635834DDCA0374954BD6DA70D876C4FA1644
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import FactoryFindForm from '../../../common/factoryFindForm/factoryFindForm';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import OperationFindForm from '../../../common/operationFindForm/operationFindForm';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
import StandardTextFindForm from '../../../common/standardTextFindForm/standardTextFindForm';

import riFaiInspectComponent from './riFaiInspect.component';
import riFaiInspectService from './riFaiInspect.svc';

let riFaiInspect = angular.module( 'rifaiinspect', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform',
    'partnumberfindform', 'factoryfindform', 'workorderfindform', 'operationfindform',
    'zoommemoform', 'standardtextfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rifai.rifaiinspect', {
                "url":      '/rifaiinspect',
                "template": '<rifaiinspect></rifaiinspect>'
            } );
    } )
    .directive( 'rifaiinspect', riFaiInspectComponent )
    .factory( 'riFaiInspectService', riFaiInspectService.factory );

export default riFaiInspect;