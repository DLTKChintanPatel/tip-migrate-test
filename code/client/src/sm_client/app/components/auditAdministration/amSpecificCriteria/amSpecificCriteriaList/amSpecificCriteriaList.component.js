// LINT_TAG D0505233551A025DEC0370470564E5DECF524BAFBAB4A274965E2D816ADD7149
'use strict';
import template from './amSpecificCriteriaList.html!text';
import controller from './amSpecificCriteriaList.controller';

let amSpecificCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaListComponent;
