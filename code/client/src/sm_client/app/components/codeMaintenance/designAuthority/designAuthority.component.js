// LINT_TAG 19F9FEEFA2B9242B102BCBD0B191872FDD7BEB56C6A97F20B00CCC39D85E4015
'use strict';
import template from './designAuthority.html!text';
import controller from './designAuthority.controller';

let designAuthorityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityComponent;