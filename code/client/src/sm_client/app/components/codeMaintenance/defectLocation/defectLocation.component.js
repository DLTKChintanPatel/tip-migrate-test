// LINT_TAG 48D8C9EDE8EB7797F78F258EF99EEB60D9E22A3DD4A79D0713BC7E119377AB68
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