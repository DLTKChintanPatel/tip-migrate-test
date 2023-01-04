// LINT_TAG DF1542AA2E6CD7AD0D03130B659F04B51631FF184ADBD57CBE79EA5F0716217B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import * as Globalize from 'jquery/globalize';
import modelNumberInfoFormComponent from './modelNumberInfoForm.component';

let modelNumberInfoFormModule = angular.module('modelnumberinfoform', [
    'ui.router', 'ui.bootstrap', 'dx', 'grid', 'app.common', 'ui.sortable'
])
    .directive('tipmodelnumberinfo', modelNumberInfoFormComponent);

export default modelNumberInfoFormModule;
