'use strict';
import template from './defectCodeQuery.html!text';
import controller from './defectCodeQuery.controller';

let defectCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeQueryComponent;
