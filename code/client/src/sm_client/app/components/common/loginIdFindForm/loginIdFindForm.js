// LINT_TAG EBB3773B15A62C44AAA8843F31A950B51B66D9C2BBC657E5FF19958089F1F21F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import loginIdFindFormComponent from './loginIdFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let loginIdFindFormModule = angular.module('loginidfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tiploginidfindform', loginIdFindFormComponent);

export default loginIdFindFormModule;