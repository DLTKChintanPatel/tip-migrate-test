// LINT_TAG DE8DE53A4D57B74ABE5FCD3CB7C99AAB51EB5E0E7C230C24CA7551B14B29DC71
'use strict';
import template from './taskCodeList.html!text';
import controller from './taskCodeList.controller';

let taskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeListComponent;
