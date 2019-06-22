'use strict';

import template from './amProcessCodeList.html!text';
import controller from './amProcessCodeList.controller';

let amProcessCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amProcessCodeListComponent;
