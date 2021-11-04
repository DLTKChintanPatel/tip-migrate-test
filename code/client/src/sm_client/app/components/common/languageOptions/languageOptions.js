// LINT_TAG 8BEAD677DA0719954EF4E592BC41BB4DEAE6F369A3A1239E369B685C883EF935
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import languageOptionsComponent from './languageOptions.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';

let languageOptionsModule = angular.module('tipLanguageOptions', [])
    .directive('tipLanguageOptions', languageOptionsComponent);

export default languageOptionsModule;
