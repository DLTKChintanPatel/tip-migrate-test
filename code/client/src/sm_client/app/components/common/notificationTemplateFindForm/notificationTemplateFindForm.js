// LINT_TAG 86B8B8E105A89244D9D912BF39533F777883E0CE157FAF89C9F8BA875B555D15
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import notificationTemplateFindFormComponent from './notificationTemplateFindForm.component';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let notificationTemplateFindFormModule = angular.module( 'notificationtemplatefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable',
    messageDialogBox.name
])
    .directive('tipnotificationtemplatefindform', notificationTemplateFindFormComponent);

export default notificationTemplateFindFormModule;