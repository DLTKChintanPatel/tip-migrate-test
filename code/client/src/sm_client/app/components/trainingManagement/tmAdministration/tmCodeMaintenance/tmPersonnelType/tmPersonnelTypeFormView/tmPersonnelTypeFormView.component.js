// LINT_TAG 487D39B5889D083CC8BF085AEC345B60145109DD694B71503894E6606D7C884F
'use strict';
import template from './tmPersonnelTypeFormView.html!text';
import controller from './tmPersonnelTypeFormView.controller';

let tmPersonnelTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeFormViewComponent;
