// LINT_TAG 2D84A430E85185186D6A4530ED132EB0C9E53082FF2A7FD54BDC637A948D6846
'use strict';
import template from './RiNcHistory.html-modified.js';
import controller from './RiNcHistory.controller';

let RiNcHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
		},
		bindToController: true
	};
};

export default RiNcHistoryComponent;
