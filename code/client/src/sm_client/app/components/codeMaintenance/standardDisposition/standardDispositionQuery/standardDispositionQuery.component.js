// LINT_TAG E2A1E0EBF4484F3B754132B7E27A2BCA7D3C538BB47E367ECA90ED3694F0E9D
'use strict';
import template from './standardDispositionQuery.html!text';
import controller from './standardDispositionQuery.controller';

let standardDispositionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionQueryComponent;
