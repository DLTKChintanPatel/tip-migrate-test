// LINT_TAG D6D80D6D1C57C115310FA6038832F72D020A3C5CFA47522B627F750018335531
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amEscalationComponent from './amEscalation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amEscalationDomain from './amEscalation.domain';
import amEscalationService from './amEscalation.svc';
import amEscalationList from './amEscalationList/amEscalationList';
import amEscalationForm from './amEscalationForm/amEscalationForm';

import 'angular-ui-sortable';

let amEscalation = angular.module( 'app.amescalation', [
    'ui.router',
    'ui.bootstrap',
    amEscalationList.name,
    amEscalationForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amescalation', {
                "abstract": true,
                "url":      '/amescalation',
                "template": '<amescalation></amescalation>'
            } );
    } )
    .directive( 'amescalation', amEscalationComponent )
    .factory( 'amescalationdomain', amEscalationDomain.factory )
    .factory( 'amescalationservice', amEscalationService.factory );
export default amEscalation;