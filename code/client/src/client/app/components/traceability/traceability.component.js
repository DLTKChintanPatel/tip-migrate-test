'use strict';
import template from './traceability.html!text';
import controller from './traceability.controller';
import './traceability.css!';

let traceabilityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default traceabilityComponent;
