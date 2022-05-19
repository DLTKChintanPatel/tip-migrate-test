// LINT_TAG B01D93F3607EA9F1F37C523081EE67D9255FE5CDDA9BC431FAB1AB009003901D
'use strict';
import template from './tmPersonnelTypeQuery.html-modified.js';
import controller from './tmPersonnelTypeQuery.controller';

let tmPersonnelTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeQueryComponent;
