// LINT_TAG B9FDF228A49E781F9B750F32C1ECF835B098CD837B4FD0E5CB2DC27400F2DE6B
'use strict';
import template from './ncActionHistory.html!text';
import controller from './ncActionHistory.controller';

let ncActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncActionHistoryComponent;