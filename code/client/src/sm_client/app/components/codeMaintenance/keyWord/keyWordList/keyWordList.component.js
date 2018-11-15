// LINT_TAG 9D7390F283C4330B2AD8082AB23365EC26C055DD17850E66C302E0D8178EEA37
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
