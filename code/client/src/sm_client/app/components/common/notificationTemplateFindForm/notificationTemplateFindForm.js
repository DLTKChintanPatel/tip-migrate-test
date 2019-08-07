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