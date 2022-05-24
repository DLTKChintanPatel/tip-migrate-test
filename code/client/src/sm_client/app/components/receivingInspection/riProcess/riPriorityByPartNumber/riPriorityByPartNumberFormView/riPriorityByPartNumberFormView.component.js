// LINT_TAG 3BB4BBF0995842630B4B5C1D916EB4C305C0FC983ED0BE3EF41DB8B53FB0B923
'use strict';
import template from './riPriorityByPartNumberFormView.html-modified.js';
import controller from './riPriorityByPartNumberFormView.controller';

let riPriorityByPartNumberFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberFormViewComponent;
