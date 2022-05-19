// LINT_TAG CA8D4242BEC3EC49C377A102ED741A678E387194AB60671C93A0345984DDFBD1
'use strict';
import template from './tmEscalationFormView.html-modified.js';
import controller from './tmEscalationFormView.controller';

let tmEscalationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationFormViewComponent;
