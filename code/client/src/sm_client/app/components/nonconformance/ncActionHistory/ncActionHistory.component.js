'use strict';
import template from './ncActionHistory.html-modified.js';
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