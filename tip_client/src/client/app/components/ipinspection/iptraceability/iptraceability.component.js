'use strict';

import template from './iptraceability.html!text';
import controller from './iptraceability.controller';
import './iptraceability.css!';

let iptraceabilityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default iptraceabilityComponent;
