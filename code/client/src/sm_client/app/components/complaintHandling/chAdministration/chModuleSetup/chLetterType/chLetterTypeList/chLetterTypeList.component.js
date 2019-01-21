// LINT_TAG 64F5C3B09AD2E084AEABE613C1550547FAF9315225F31C05FED9A8D8A3D8A505
'use strict';
import template from './chLetterTypeList.html!text';
import controller from './chLetterTypeList.controller';

let chLetterTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeListComponent;
