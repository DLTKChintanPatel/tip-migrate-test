// LINT_TAG FD9041984B01CB5FED089E9736151150FACE89124E8C9FEA0AFB0DF6BFE4753
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import helpFormComponent from './helpForm.component';

let helpFormModule = angular.module('helpform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tiphelpform', helpFormComponent);

export default helpFormModule;
