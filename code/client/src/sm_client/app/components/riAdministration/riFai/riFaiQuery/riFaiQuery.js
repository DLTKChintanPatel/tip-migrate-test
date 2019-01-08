// LINT_TAG 4B4397012069A64A3974B474331DA6B720955316FF174F7C29AB5FD6C00B4F5A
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

import riFaiQueryComponent from './riFaiQuery.component';
import riFaiQueryService from './riFaiQuery.svc';

let riFaiQuery = angular.module( 'rifaiquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform',
    'partnumberfindform', 'factoryfindform', 'workorderfindform', 'operationfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rifai.rifaiquery', {
                "url":      '/rifaiquery',
                "template": '<rifaiquery></rifaiquery>'
            } );
    } )
    .directive( 'rifaiquery', riFaiQueryComponent )
    .factory( 'riFaiQueryService', riFaiQueryService.factory );

export default riFaiQuery;