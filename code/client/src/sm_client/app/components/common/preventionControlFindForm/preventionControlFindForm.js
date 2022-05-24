// LINT_TAG 83247315493F928EA4D0AEDC47D89783D781875454B6CC1E49544D5ED1D91AEE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import preventionControlFindFormComponent from './preventionControlFindForm.component';

let preventionControlFindFormModule = angular.module('preventioncontrolfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tippreventioncontrolfindform', preventionControlFindFormComponent);

export default preventionControlFindFormModule;