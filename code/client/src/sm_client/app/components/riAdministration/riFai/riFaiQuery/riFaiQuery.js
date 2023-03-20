// LINT_TAG 8B3C83A5CC19F5988EE595F77A2D2A4FC3DA48A3FD7BED2126C3334E603D94D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import supplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import manufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';

import riFaiQueryComponent from './riFaiQuery.component';
import riFaiQueryService from './riFaiQuery.service';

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