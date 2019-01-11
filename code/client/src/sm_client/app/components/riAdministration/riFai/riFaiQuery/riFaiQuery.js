// LINT_TAG C59E26A7571313787BCA9D673066909786A6630013E8DE218C0B5DB31916A173
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import supplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import manufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';

import riFaiQueryComponent from './riFaiQuery.component';
import riFaiQueryService from './riFaiQuery.svc';

let riFaiQuery = angular.module( 'rifaiquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid','partnumberfindform', 'supplierfindform', 'manufacturerfindform',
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