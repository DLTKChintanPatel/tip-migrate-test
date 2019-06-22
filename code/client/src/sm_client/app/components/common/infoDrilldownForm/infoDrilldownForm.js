'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import infoDrilldownFormComponent from './infoDrilldownForm.component';

let infoDrilldownFormModule = angular.module('infodrilldownform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipinfodrilldownform', infoDrilldownFormComponent);

export default infoDrilldownFormModule;
