// LINT_TAG 6838DF2CB1B1075E1CD891DEA1C08964CE2FDFB7AC13CF84AE3858F045827A2F
'use strict';
import template from './tmTrainingTypeQuery.html-modified.js';
import controller from './tmTrainingTypeQuery.controller';

let tmTrainingTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeQueryComponent;
