// LINT_TAG 19FC4F4C1D4BBB196BE4D14A8DB39573983F439D781BEC9086CBDA12C5059CB6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
//import loginIdFindFormComponent from './loginIdFindForm.component';
import procedureCodeFindFormComponent from './procedureCodeFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

//let loginIdFindFormModule = angular.module('loginidfindform', [
let procedureCodeFindFormModule = angular.module('procedurecodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
//.directive('tiploginidfindform', loginIdFindFormComponent);
    .directive('tipprocedurecodefindform', procedureCodeFindFormComponent);

//export default loginIdFindFormModule;
export default procedureCodeFindFormModule;
