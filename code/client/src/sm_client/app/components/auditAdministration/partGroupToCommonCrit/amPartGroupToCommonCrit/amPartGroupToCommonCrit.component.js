// LINT_TAG A7181F6258C7D114961B22B4275757366CA56461DD7AC46B18656DFE3BE4E7CA
'use strict';
import template from './amPartGroupToCommonCrit.html!text';
import controller from './amPartGroupToCommonCrit.controller';

let amPartGroupToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amPartGroupToCommonCritComponent;