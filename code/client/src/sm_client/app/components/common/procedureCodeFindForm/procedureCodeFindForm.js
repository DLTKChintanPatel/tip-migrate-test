// LINT_TAG EA68F10BCCEDC56742A864E1FE3228BB66DE9C207F5080EB285F02E81AA23E56
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
//import loginIdFindFormComponent from './loginIdFindForm.component';
import procedureCodeFindFormComponent from './procedureCodeFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

//let loginIdFindFormModule = angular.module('loginidfindform', [
let procedureCodeFindFormModule = angular.module('procedurecodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
//.directive('tiploginidfindform', loginIdFindFormComponent);
    .directive('tipprocedurecodefindform', procedureCodeFindFormComponent);

//export default loginIdFindFormModule;
export default procedureCodeFindFormModule;
