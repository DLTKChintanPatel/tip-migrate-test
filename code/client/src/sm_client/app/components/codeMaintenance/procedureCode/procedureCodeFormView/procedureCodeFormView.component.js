// LINT_TAG BD50E511F42B2EED95DCEC4530BA73F701E4DF51629F57FEC265C5B6E94308EA
'use strict';
import template from './procedureCodeFormView.html!text';
import controller from './procedureCodeFormView.controller';

let procedureCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureCodeFormViewComponent;
