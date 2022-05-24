// LINT_TAG F65F0CE404D52DDF5B27B4C00332FE694E34C8C5DAFB5A6AC77876997954877C
'use strict';
import template from './tmTrainingTypeList.html-modified.js';
import controller from './tmTrainingTypeList.controller';

let tmTrainingTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeListComponent;

