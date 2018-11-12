// LINT_TAG 9B549463BAE11301250BF7DD39EF259430ED9A9959C758282A5D201BF54DC085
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
