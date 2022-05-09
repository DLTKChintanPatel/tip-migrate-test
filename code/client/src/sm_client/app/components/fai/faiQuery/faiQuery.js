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

import faiQueryComponent from './faiQuery.component';
import faiQueryService from './faiQuery.svc';

let faiQuery = angular.module( 'faiquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform',
    'partnumberfindform', 'factoryfindform', 'workorderfindform', 'operationfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fai.faiquery', {
                "url":      '/faiquery',
                "template": '<faiquery></faiquery>'
            } );
    } )
    .directive( 'faiquery', faiQueryComponent )
    .factory( 'faiQueryService', faiQueryService.factory );

export default faiQuery;