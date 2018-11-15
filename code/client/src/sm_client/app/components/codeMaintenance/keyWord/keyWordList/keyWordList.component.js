// LINT_TAG B8A2349190E5D083611788AD7C34F47EF7D164FBCBF2C19BE7942A7475371F8F
'use strict';
import template from './keyWordList.html!text';
import controller from './keyWordList.controller';

let keyWordListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordListComponent;
