'use strict';
import template from './auditProcess.html!text';
// import controller from './auditProcess.controller';

let auditProcessComponent = function(){
	return {
		template,
		// controller,
		restrict: 'E',
		// controllerAs: 'vm',
		// scope: {},
		// bindToController: true
	};
};

export default auditProcessComponent;
