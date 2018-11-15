// LINT_TAG 5BF681E319F668C1F429D9DF65311ADE3F2767073C463F480593798AEE66574A
'use strict';
import template from './amCommonCriteria.html!text';
import controller from './amCommonCriteriaState.controller';

let amCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaComponent;
