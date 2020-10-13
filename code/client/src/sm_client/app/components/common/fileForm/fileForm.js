// LINT_TAG B95955C70CD5FD1DC90500436CB88F5162A29AFD730B131034ABC13C48E46A26
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import fileFormComponent from './fileForm.component';

let fileFormModule = angular.module('fileform', [
    'ui.router', 'ui.bootstrap', 'app.common'
])
    .directive('tipfileform', fileFormComponent);

export default fileFormModule;