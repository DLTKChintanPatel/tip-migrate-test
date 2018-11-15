// LINT_TAG BBB270F196ED39B2447F231DF35EBD40BFD7D83A3BA902D66BD9C5E11BD9B96E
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