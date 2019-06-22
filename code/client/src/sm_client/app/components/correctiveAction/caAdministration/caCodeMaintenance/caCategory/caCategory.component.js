// LINT_TAG 10E06950845C2986EFF51C16463465ECB860E38C8028E6004E7C9602DF6666F
'use strict';
import template from './caCategory.html!text';
import controller from './caCategoryState.controller';

let caCategoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryComponent;