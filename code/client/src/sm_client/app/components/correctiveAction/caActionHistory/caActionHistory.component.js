// LINT_TAG F020571150EDE266962D42DC083FD43701E54EBC4CDA91BBF0B3835B270F4C99
'use strict';
import template from './caActionHistory.html!text';
import controller from './caActionHistory.controller';

let caActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caActionHistoryComponent;