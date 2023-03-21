// LINT_TAG A68D391E590C0B2EB3B748977531EBCFBA0424A66579C857400C12ABFF3D147F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import FactoryFindForm from '../../../common/factoryFindForm/factoryFindForm';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import OperationFindForm from '../../../common/operationFindForm/operationFindForm';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
import StandardTextFindFormModule from '../../../common/standardTextFindForm/standardTextFindForm';

import riFaiInspectComponent from './riFaiInspect.component';
import riFaiInspectService from './riFaiInspect.svc';

let riFaiInspect = angular.module( 'rifaiinspect', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform',
    'partnumberfindform', 'factoryfindform', 'workorderfindform', 'operationfindform',
    'zoommemoform', StandardTextFindFormModule.name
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