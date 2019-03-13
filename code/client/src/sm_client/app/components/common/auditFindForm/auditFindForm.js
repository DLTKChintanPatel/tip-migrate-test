// LINT_TAG 90E61911D1378DB3851F31B98B42DF2F368C84E0ECC1A11BC042CD8549556DE0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import auditFindFormComponent from './auditFindForm.component';
import locationFindForm from './../locationFindForm/locationFindForm';
import factoryFindForm from './../factoryFindForm/factoryFindForm';
import customerFindForm from './../customerFindForm/customerFindForm';
import programFindForm from './../programFindForm/programFindForm';
import projectFindForm from './../projectFindForm/projectFindForm';
import partGroupFindForm from './../partGroupFindForm/partGroupFindForm';
import supplierFineForm from './../supplierFindForm/supplierFindForm';
import partNumberFindForm from './../partNumberFindForm/partNumberFindForm';
import commodityFindForm from './../commodityFindForm/commodityFindForm';

let auditFindFormModule = angular.module('auditfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    'locationfindform', 'factoryfindform', 'customerfindform', 'programfindform', 'projectfindform',
    'partgroupfindform', 'supplierfindform', 'partnumberfindform', 'commodityfindform'
])
    .directive('tipauditfindform', auditFindFormComponent);

export default auditFindFormModule;
