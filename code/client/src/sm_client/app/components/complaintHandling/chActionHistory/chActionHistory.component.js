// LINT_TAG 9F865B3367D75130BA8A34E31FDA66FDEF9E401DAAFF846B4279BFE7FC72C2A
'use strict';
import template from './chActionHistory.html-modified.js';
import controller from './chActionHistory.controller';

let chActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chActionHistoryComponent;