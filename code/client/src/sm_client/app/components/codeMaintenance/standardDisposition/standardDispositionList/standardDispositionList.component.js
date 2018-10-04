// LINT_TAG 3086CD5501724E04EDA8ABDCE7B6C5BE40A8CF380FF57A0E6D9E3CC033640085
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
