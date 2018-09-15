// LINT_TAG 4CFE44C92514B17C17DF445CCDA4E962969949D25777CD89FF30CB2926B82EF3
'use strict';
import template from './defectLocation.html!text';
import controller from './defectLocation.controller';

let defectLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationComponent;