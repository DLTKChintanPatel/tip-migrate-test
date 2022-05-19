// LINT_TAG BE4CB7C789447B7139C156E09474AFF3CF827E8D039EA4C7DCC1BAC564E73392
'use strict';
import template from './subscriptionIdentifier.html-modified.js';
import controller from './subscriptionIdentifierState.controller';

let subscriptionIdentifierComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default subscriptionIdentifierComponent;