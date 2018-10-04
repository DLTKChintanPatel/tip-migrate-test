// LINT_TAG D6B83B2AD9B794BE4F22471F082D4DCE6ACBF0890C2BEAB00C61012D66D1B773
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import subscriptionIdentifierFindFormComponent from './subscriptionIdentifierFindForm.component';

let subscriptionIdentifierFindFormModule = angular.module('subscriptionIdentifierFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipsubscriptionidentifierfindform', subscriptionIdentifierFindFormComponent);

export default subscriptionIdentifierFindFormModule;