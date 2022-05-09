// LINT_TAG F2FD8BE16F24494D25CACF27EC7144BEE3E73D58D52AC9703FA729C1A1E9BEAF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import dmDocumentFindFormComponent from './dmDocumentFindForm.component';
import projectFindFormModule from '../projectFindForm/projectFindForm';
import contractFindFormModule from '../contractFindForm/contractFindForm';
import factoryFindFormModule from '../factoryFindForm/factoryFindForm';
import locationFindFormModule from '../locationFindForm/locationFindForm';
import programFindFormModule from '../programFindForm/programFindForm';
import customerFindFormModule from '../customerFindForm/customerFindForm';
import departmentFindForm from '../departmentFindForm/departmentFindForm';
import loginIdFindForm from '../loginIdFindForm/loginIdFindForm';
import partNumberFindForm from '../partNumberFindForm/partNumberFindForm';

let dmDocumentFindFormModule = angular.module('dmtemplatefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', projectFindFormModule.name,
    contractFindFormModule.name, factoryFindFormModule.name, locationFindFormModule.name,
    programFindFormModule.name, customerFindFormModule.name, departmentFindForm.name,
    loginIdFindForm.name, partNumberFindForm.name  
])
    .directive('tipdmtemplatefindform', dmDocumentFindFormComponent);

export default dmDocumentFindFormModule;