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