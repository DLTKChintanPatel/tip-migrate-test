'use strict';
import template from './defectLocation.html!text';
import controller from './defectLocation.controller';

let defectLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationComponent;