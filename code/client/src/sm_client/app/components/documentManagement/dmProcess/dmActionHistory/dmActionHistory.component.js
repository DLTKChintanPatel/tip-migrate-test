'use strict';
import template from './dmActionHistory.html-modified.js';
import controller from './dmActionHistory.controller';

let dmActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmActionHistoryComponent;