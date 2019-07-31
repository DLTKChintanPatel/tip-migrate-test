// LINT_TAG A626F00C97589C95CDA21AC60F4CA613957E2E20680150BD037267709C4CF10C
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
