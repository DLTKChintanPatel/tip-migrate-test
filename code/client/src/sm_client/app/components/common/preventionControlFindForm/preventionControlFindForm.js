// LINT_TAG 94AD79AB37BD258849E1204B828148D9DABA11AB2DC479DDF3B9B58FCDA64B2B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import preventionControlFindFormComponent from './preventionControlFindForm.component';

let preventionControlFindFormModule = angular.module('binlocationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipbinlocationfindform', preventionControlFindFormComponent);

export default preventionControlFindFormModule;