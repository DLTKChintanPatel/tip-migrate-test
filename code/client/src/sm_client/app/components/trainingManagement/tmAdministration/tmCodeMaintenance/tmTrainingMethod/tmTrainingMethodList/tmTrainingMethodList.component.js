// LINT_TAG 46A00D97528AE37F185A676847A305B38A7E2F791335FBB4186FF9A4EEC7B7F7
'use strict';
import template from './tmTrainingMethodList.html!text';
import controller from './tmTrainingMethodList.controller';

let tmTrainingMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodListComponent;

