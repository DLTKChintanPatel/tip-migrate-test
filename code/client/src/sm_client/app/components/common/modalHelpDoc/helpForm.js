// LINT_TAG 91021DCFCB638ABB2539973B2BC22268975172C4794D08598EC0B908BE7324A3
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
