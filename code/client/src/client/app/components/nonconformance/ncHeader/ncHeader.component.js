'use strict';

import template from './ncHeader.html!text';
import controller from './ncHeader.controller';

let ncHeaderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncHeaderComponent;
