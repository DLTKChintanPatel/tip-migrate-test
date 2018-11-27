// LINT_TAG 8783B8AACC87AE9B9F311D797A158C33119B5366D66CCA362859D619D5893F2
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
