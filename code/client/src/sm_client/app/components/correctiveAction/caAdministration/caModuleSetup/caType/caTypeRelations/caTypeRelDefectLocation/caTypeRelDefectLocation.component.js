// LINT_TAG 398F729AD277A708BEF5142C2A2ACC0253F515E36373DF94FBD2ABBCF6E0AD7F
'use strict';
import template from './caTypeRelDefectLocation.html!text';
import controller from './caTypeRelDefectLocation.controller';

let caTypeRelDefectLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelDefectLocationComponent;