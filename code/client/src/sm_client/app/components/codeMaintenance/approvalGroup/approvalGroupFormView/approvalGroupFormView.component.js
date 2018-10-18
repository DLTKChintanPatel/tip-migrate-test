// LINT_TAG E8B3947D88BFB020757728CAA60DEDC679BE040DCA1BCA6C08A7F0A0A78DABF8
'use strict';
import template from './approvalGroupFormView.html!text';
import controller from './approvalGroupFormView.controller';

let approvalGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupFormViewComponent;
