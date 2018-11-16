// LINT_TAG 4FFC126E94F155491E282E7C24064833CBD85EC97A71578858AB5D83999D8FB6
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
