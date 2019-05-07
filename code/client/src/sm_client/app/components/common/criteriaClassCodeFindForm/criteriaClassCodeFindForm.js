// LINT_TAG AA8C5E1DC78B48AB614CFB5ECB3E0C02C67B8D1A7910398F03D68D70DA0CDBA2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import criteriaClassCodeFindFormComponent from './criteriaClassCodeFindForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let criteriaClassCodeFindFormModule = angular.module('criteriaclasscodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipcriteriaclasscodefindform', criteriaClassCodeFindFormComponent);

export default criteriaClassCodeFindFormModule;
