'use strict';
import template from './ncActionHistory.html';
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