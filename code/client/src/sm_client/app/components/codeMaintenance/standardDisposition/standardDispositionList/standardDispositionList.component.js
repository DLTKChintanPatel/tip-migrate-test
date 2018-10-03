// LINT_TAG 15EAC1F377DDF38B44F591AFC233A7C098F426E2FEFBE72DBF77DD7D31E1955C
'use strict';
import template from './standardDispositionList.html!text';
import controller from './standardDispositionList.controller';

let standardDispositionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionListComponent;
