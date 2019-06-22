'use strict';
import template from './workCenter.html!text';
import controller from './workCenter.controller';

let workCenterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workCenterComponent;