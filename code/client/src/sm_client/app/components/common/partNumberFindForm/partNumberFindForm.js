// LINT_TAG 6B80B61A0E09472A9F8A8D0235E2A737D7DA9260D99BCED531E95090B23A91BB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import partNumberFindFormComponent from './partNumberFindForm.component';

let partNumberFindFormModule = angular.module('partnumberfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tippartnumberfindform', partNumberFindFormComponent);

export default partNumberFindFormModule;