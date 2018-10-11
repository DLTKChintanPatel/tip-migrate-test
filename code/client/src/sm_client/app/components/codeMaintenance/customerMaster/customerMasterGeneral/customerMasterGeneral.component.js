// LINT_TAG 750A737E185AA9D5AD54810CF5DC5FA8828561CEEC71FAF6967AE4D8294622A0
'use strict';
import template from './customerMasterGeneral.html!text';
import controller from './customerMasterGeneral.controller';

let customerMasterGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterGeneralComponent;
