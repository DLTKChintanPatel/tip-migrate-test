// LINT_TAG C178B4B1874E0C3E158A8C29CBD14997413B27B58DEBA167DEFD4EB6EA3A4C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPassFailCodeComponent from './amPassFailCode.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amPassFailCodeDomain from './amPassFailCode.domain';
import amPassFailCodeService from './amPassFailCode.svc';
import amPassFailCodeList from './amPassFailCodeList/amPassFailCodeList';
import amPassFailCodeForm from './amPassFailCodeForm/amPassFailCodeForm';

import 'angular-ui-sortable';

let amPassFailCode = angular.module( 'app.ampassfailcode', [
    'ui.router',
    'ui.bootstrap',
    amPassFailCodeList.name,
    amPassFailCodeForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ampassfailcode', {
                "abstract": true,
                "url":      '/ampassfailcode',
                "template": '<ampassfailcode></ampassfailcode>'
            } );
    } )
    .directive( 'ampassfailcode', amPassFailCodeComponent )
    .factory( 'ampassfailcodedomain', amPassFailCodeDomain.factory )
    .factory( 'ampassfailcodeservice', amPassFailCodeService.factory );
export default amPassFailCode;