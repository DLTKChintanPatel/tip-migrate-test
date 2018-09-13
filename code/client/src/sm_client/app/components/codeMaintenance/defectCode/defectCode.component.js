'use strict';
import template from './defectCode.html!text';
import controller from './defectCode.controller';

let defectCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeComponent;