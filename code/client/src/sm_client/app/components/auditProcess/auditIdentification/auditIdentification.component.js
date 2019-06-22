'use strict';

import template from './auditIdentification.html!text';
import controller from './auditIdentification.controller';

let auditIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditIdentificationComponent;
