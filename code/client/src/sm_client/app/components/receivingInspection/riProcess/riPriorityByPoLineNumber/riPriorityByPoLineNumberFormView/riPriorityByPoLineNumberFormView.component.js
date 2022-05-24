// LINT_TAG 62BDB271C5EFF0ADD96B2D0AE48D64C536231475E09AE7E2DD7506FE5B3E6681
'use strict';
import template from './riPriorityByPoLineNumberFormView.html-modified.js';
import controller from './riPriorityByPoLineNumberFormView.controller';

let riPriorityByPoLineNumberFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPoLineNumberFormViewComponent;
