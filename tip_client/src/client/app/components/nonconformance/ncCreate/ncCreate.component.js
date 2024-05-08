'use strict';

import template from './ncCreate.html!text';
import controller from './ncCreate.controller';

let ncCreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncCreateComponent;
