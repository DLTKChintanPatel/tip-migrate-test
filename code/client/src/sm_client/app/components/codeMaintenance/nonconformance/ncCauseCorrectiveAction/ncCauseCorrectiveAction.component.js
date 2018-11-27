// LINT_TAG F07C2995FB1CE109ACE96E60CB66FCFFD44A29E4EE55D452193D0530BC55707C
'use strict';
import template from './ncCauseCorrectiveAction.html!text';
import controller from './ncCauseCorrectiveAction.controller';

let ncCauseCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncCauseCorrectiveActionComponent;