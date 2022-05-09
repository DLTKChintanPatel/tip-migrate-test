// LINT_TAG A2C7C6411E0D5CB4BF498EE617E7B020DBCDAAC6A7F3997A0C68D748CC93C0E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPassFailCodeComponent from './amPassFailCode.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amPassFailCodeDomain from './amPassFailCode.domain';
import amPassFailCodeService from './amPassFailCode.svc';
import amPassFailCodeList from './amPassFailCodeList/amPassFailCodeList';
import amPassFailCodeQuery from './amPassFailCodeQuery/amPassFailCodeQuery';
import amPassFailCodeForm from './amPassFailCodeForm/amPassFailCodeForm';

import 'angular-ui-sortable';

let amPassFailCode = angular.module( 'app.ampassfailcode', [
    'ui.router',
    'ui.bootstrap',
    amPassFailCodeList.name,
    amPassFailCodeForm.name,
    amPassFailCodeQuery.name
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