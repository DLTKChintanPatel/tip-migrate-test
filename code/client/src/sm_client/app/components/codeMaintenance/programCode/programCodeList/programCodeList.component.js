// LINT_TAG B1B500C89C818C4263A682A0AC1E192C2A0D721A9BB0AEAC4CED2EF445A449E
'use strict';
import template from './programCodeList.html!text';
import controller from './programCodeList.controller';

let programCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeListComponent;
