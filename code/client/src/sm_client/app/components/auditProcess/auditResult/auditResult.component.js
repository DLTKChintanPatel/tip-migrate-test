'use strict';

import template from './auditResult.html';
import controller from './auditResult.controller';

let auditResultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditResultComponent;
