// LINT_TAG E6BDC649F52950BAF21484C3E73BDAB92BE60B125D59A3224C3F2CFDA9601B4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import ncWorkflowHoldStatusPromptComponent from './ncWorkflowHoldStatusPrompt.component';

let ncWorkflowHoldStatusPromptModule = angular.module('ncworkflowholdstatusprompt', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tipncworkflowholdstatusprompt', ncWorkflowHoldStatusPromptComponent);

export default ncWorkflowHoldStatusPromptModule;