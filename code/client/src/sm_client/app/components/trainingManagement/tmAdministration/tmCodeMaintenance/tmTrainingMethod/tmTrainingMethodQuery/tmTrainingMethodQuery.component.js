// LINT_TAG C70105A0A55121803639D45FFD031CE497DB432C0392BD9BC2DA7F25E7529EBD
'use strict';
import template from './tmTrainingMethodQuery.html-modified.js';
import controller from './tmTrainingMethodQuery.controller';

let tmTrainingMethodQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodQueryComponent;
