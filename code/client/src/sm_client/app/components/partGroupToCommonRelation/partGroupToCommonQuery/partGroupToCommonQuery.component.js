'use strict';

import template from './partGroupToCommonQuery.html';
import controller from './partGroupToCommonQuery.controller';

let partGroupToCommonQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupToCommonQueryComponent;
