// LINT_TAG 5FBFA425CC8E4E1E904473428B9DAE45A991A4FE271D762724BAC8F14F604B3A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import operationUpdateFormComponent from './operationUpdateForm.component';

let operationUpdateFormModule = angular.module( 'operationupdateform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
] ).directive( 'tipoperationupdateform', operationUpdateFormComponent );

export default operationUpdateFormModule;