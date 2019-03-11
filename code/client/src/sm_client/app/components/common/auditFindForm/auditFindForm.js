// LINT_TAG 9DC8F9B6235CA5A0136CFF672AA47C365B41814128F5754D83C215C1A60FA6E4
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
